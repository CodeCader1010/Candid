// AST interpreter with lexical function environments and bounded execution.
class Environment {
  constructor(parent = null) { this.parent = parent; this.values = new Map(); }
  find(name) { return this.values.has(name) ? this : this.parent ? this.parent.find(name) : null; }
  get(name, span) {
    const scope = this.find(name);
    if (!scope) throw new RuntimeError('R001', 'Unknown variable: ' + name, span);
    return scope.values.get(name);
  }
  set(name, value, span) {
    const scope = this.find(name);
    if (!scope) throw new RuntimeError('R001', 'Unknown variable: ' + name, span);
    scope.values.set(name, value);
  }
}

function execute(program, limits = {}) {
  const maxSteps = limits.steps ?? 100000;
  const maxDepth = limits.depth ?? 64;
  const maxOutput = limits.output ?? 65536;
  const global = new Environment();
  const outputLines = [];
  let steps = 0, depth = 0, outputLength = 0;
  function tick(span) {
    if (++steps > maxSteps) throw new TimeoutError('R002', 'Execution step limit exceeded.', span, 'Check for an infinite loop or recursion.');
  }
  function fail(message, span) { throw new RuntimeError('R003', message, span); }
  function checked(value, span) {
    if (typeof value === 'number' && !Number.isFinite(value)) fail('Result is not a finite number.', span);
    if (typeof value === 'string' && value.length > 65536) fail('Text exceeds the 65,536 character limit.', span);
    return value;
  }
  function boolean(value, span) {
    if (typeof value !== 'boolean') fail('A boolean is required.', span);
    return value;
  }
  function evaluateNode(n, env) {
    tick(n.span);
    if (n.type === 'literal') return n.value;
    if (n.type === 'name') return env.get(n.name, n.span);
    if (n.type === 'call') {
      const args = n.args.map(arg => evaluateNode(arg, env));
      if (builtinNames.includes(n.name)) {
        try { return checked(callBuiltin(n.name, args), n.span); }
        catch (error) { if (error instanceof CandidError) throw error; fail(error.message, n.span); }
      }
      const fn = env.get(n.name, n.span);
      if (!fn || fn.kind !== 'function') fail(n.name + ' is not a function.', n.span);
      if (args.length !== fn.params.length) fail(n.name + ' needs ' + fn.params.length + ' arguments.', n.span);
      if (depth >= maxDepth) throw new RecursionError('R004', 'Function call depth limit exceeded.', n.span, 'Check the recursion base case.');
      const scope = new Environment(fn.closure);
      fn.params.forEach((param, index) => scope.values.set(param, args[index]));
      depth++;
      try {
        const result = executeBlock(fn.body, scope, true);
        return result ? result.value : null;
      } finally { depth--; }
    }
    if (n.type === 'unary') {
      const value = evaluateNode(n.operand, env);
      if (n.op === 'not') return !boolean(value, n.span);
      if (typeof value !== 'number') fail('A sign needs a number.', n.span);
      return checked(n.op === '-' ? -value : value, n.span);
    }
    if (n.type === 'binary') {
      const left = evaluateNode(n.left, env);
      const right = evaluateNode(n.right, env);
      const op = n.op;
      if (op === 'and' || op === 'or') {
        boolean(left, n.span); boolean(right, n.span);
        return op === 'and' ? left && right : left || right;
      }
      if (op === '==') return left === right;
      if (op === '!=') return left !== right;
      if (['<', '>', '<=', '>='].includes(op)) {
        if (typeof left !== typeof right || !['number', 'string'].includes(typeof left)) fail('Compare two numbers or two pieces of text.', n.span);
        if (op === '<') return left < right;
        if (op === '>') return left > right;
        if (op === '<=') return left <= right;
        return left >= right;
      }
      if (op === '+' && (typeof left === 'string' || typeof right === 'string')) return checked(String(left) + String(right), n.span);
      if (typeof left !== 'number' || typeof right !== 'number') fail('Math needs numbers.', n.span);
      if ((op === '/' || op === '%') && right === 0) fail('Cannot divide by zero.', n.span);
      if (op === '+') return checked(left + right, n.span);
      if (op === '-') return checked(left - right, n.span);
      if (op === '*') return checked(left * right, n.span);
      if (op === '/') return checked(left / right, n.span);
      return checked(left % right, n.span);
    }
    fail('Unknown expression.', n.span);
  }
  function executeBlock(body, env, inFunction) {
    for (const statement of body) {
      tick(statement.span);
      if (statement.type === 'let') env.values.set(statement.name, evaluateNode(statement.value, env));
      else if (statement.type === 'set') env.set(statement.name, evaluateNode(statement.value, env), statement.span);
      else if (statement.type === 'function') env.values.set(statement.name, { kind: 'function', params: statement.params, body: statement.body, closure: env });
      else if (statement.type === 'return') {
        if (!inFunction) fail('return can only be used inside a function.', statement.span);
        return { value: statement.value ? evaluateNode(statement.value, env) : null };
      } else if (statement.type === 'print') {
        const value = evaluateNode(statement.value, env);
        if (value && typeof value === 'object') fail('Cannot print a function.', statement.span);
        const text = String(value);
        const next = outputLength + text.length + (outputLines.length ? 1 : 0);
        if (next > maxOutput) fail('Output exceeds the 65,536 character limit.', statement.span);
        outputLines.push(text); outputLength = next;
      } else if (statement.type === 'if') {
        let selected = statement.otherwise;
        for (const branch of statement.branches) {
          if (boolean(evaluateNode(branch.condition, env), branch.condition.span)) { selected = branch.body; break; }
        }
        const result = executeBlock(selected, env, inFunction);
        if (result) return result;
      } else if (statement.type === 'while') {
        while (boolean(evaluateNode(statement.condition, env), statement.condition.span)) {
          tick(statement.span);
          const result = executeBlock(statement.body, env, inFunction);
          if (result) return result;
        }
      }
    }
    return null;
  }
  try { executeBlock(program.body, global, false); }
  catch (error) { error.printed = outputLines.slice(); throw error; }
  return outputLines;
}

function run() {
  output.classList.remove('error');
  clearProblems();
  try {
    if (code.value.split('\n').length > 2000) throw new LexError('L007', 'Program exceeds the 2,000 line limit.', { line: 2001, column: 1 });
    const printed = execute(parse(code.value));
    output.textContent = printed.length ? printed.join('\n') : 'Program finished without output.';
    status.textContent = 'Finished';
  } catch (error) {
    const known = error instanceof CandidError;
    const span = known && error.span ? error.span : { line: 1, column: 1 };
    const line = span.line || 1;
    const column = span.column || 1;
    const message = known ? error.message : 'An internal error occurred.';
    const sourceLine = (code.value.split(/\r?\n/)[line - 1] || '').slice(0, 240);
    const caret = ' '.repeat(Math.min(column - 1, 240)) + '^';
    const prefix = error.printed && error.printed.length ? error.printed.join('\n') + '\n\n' : '';
    output.textContent = prefix + 'Line ' + line + ', column ' + column + (known ? ' [' + error.code + ']' : '') + ': ' + message + '\n' + sourceLine + '\n' + caret + (known && error.hint ? '\nHint: ' + error.hint : '');
    output.classList.add('error');
    status.textContent = 'Stopped on line ' + line;
    showProblem(line, message);
  }
}
