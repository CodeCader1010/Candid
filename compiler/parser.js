// Recursive-descent parser for the line-oriented Candid syntax.
function parse(source) {
  const tokens = lex(source);
  let pos = 0, depth = 0, nodes = 0;
  const current = () => tokens[pos];
  const at = value => current().value === value;
  function error(message, token = current()) { throw new ParseError('P001', message, token.span); }
  function node(type, token, fields = {}) {
    if (++nodes > 20000) error('Program has too many syntax nodes.', token);
    return { type, span: token.span, ...fields };
  }
  function nested(callback) {
    if (++depth > 128) error('Syntax nesting exceeds the limit.');
    try { return callback(); } finally { depth--; }
  }
  function take(value) {
    if (!at(value)) error('Expected ' + value + '.');
    return tokens[pos++];
  }
  function identifier() {
    const token = current();
    if (token.type !== 'word' || keywords.includes(token.value)) error('Expected a variable or function name.');
    pos++;
    return token;
  }
  function endLine() {
    if (current().type !== 'newline' && current().type !== 'eof') error('Expected the end of the line.');
    while (current().type === 'newline') pos++;
  }
  function primary() {
    return nested(() => {
      const token = current();
      if (token.type === 'number' || token.type === 'string') {
        pos++; return node('literal', token, { value: token.value });
      }
      if (token.type === 'word') {
        pos++;
        if (token.value === 'true' || token.value === 'false') return node('literal', token, { value: token.value === 'true' });
        if (keywords.includes(token.value) && !builtinNames.includes(token.value)) error('Expected a value.', token);
        let result = node('name', token, { name: token.value });
        if (at('(')) {
          pos++;
          const args = [];
          if (!at(')')) {
            args.push(expression());
            while (at(',')) { pos++; args.push(expression()); }
          }
          take(')');
          result = node('call', token, { name: token.value, args });
        }
        return result;
      }
      if (at('(')) { pos++; const result = expression(); take(')'); return result; }
      error('Expected a value.');
    });
  }
  function unary() {
    return nested(() => {
      if (at('-') || at('+') || at('not')) {
        const token = tokens[pos++];
        return node('unary', token, { op: token.value, operand: unary() });
      }
      return primary();
    });
  }
  function binary(next, operators) {
    let result = next();
    while (operators.includes(current().value) && (current().type === 'symbol' || current().type === 'word')) {
      const token = tokens[pos++];
      result = node('binary', token, { op: token.value, left: result, right: next() });
    }
    return result;
  }
  const multiply = () => binary(unary, ['*', '/', '%']);
  const add = () => binary(multiply, ['+', '-']);
  const compare = () => binary(add, ['==', '!=', '<', '>', '<=', '>=']);
  // not binds less tightly than comparisons, as in the original interpreter.
  function logicalNot() {
    return nested(() => {
      if (at('not')) { const token = tokens[pos++]; return node('unary', token, { op: 'not', operand: logicalNot() }); }
      return compare();
    });
  }
  const and = () => binary(logicalNot, ['and']);
  const expression = () => binary(and, ['or']);
  function block(stops) {
    return nested(() => {
      const body = [];
      while (current().type !== 'eof' && !(current().type === 'word' && stops.includes(current().value))) {
        if (current().type === 'newline') { pos++; continue; }
        body.push(statement());
      }
      return body;
    });
  }
  function statement() {
    const token = current();
    if (token.type !== 'word') error('Expected an instruction.');
    pos++;
    if (token.value === 'let' || token.value === 'set') {
      const name = identifier().value;
      take('=');
      const value = expression(); endLine();
      return node(token.value, token, { name, value });
    }
    if (token.value === 'print' || token.value === 'return') {
      const value = token.value === 'return' && (current().type === 'newline' || current().type === 'eof') ? null : expression();
      endLine(); return node(token.value, token, { value });
    }
    if (token.value === 'if') {
      const branches = [];
      let condition = expression(); endLine();
      branches.push({ condition, body: block(['elif', 'else', 'end']) });
      while (at('elif') && current().type === 'word') {
        pos++; condition = expression(); endLine();
        branches.push({ condition, body: block(['elif', 'else', 'end']) });
      }
      let otherwise = [];
      if (at('else') && current().type === 'word') { pos++; endLine(); otherwise = block(['end']); }
      take('end'); endLine();
      return node('if', token, { branches, otherwise });
    }
    if (token.value === 'while') {
      const condition = expression(); endLine();
      const body = block(['end']); take('end'); endLine();
      return node('while', token, { condition, body });
    }
    if (token.value === 'fn') {
      const name = identifier().value;
      take('(');
      const params = [];
      if (!at(')')) {
        params.push(identifier().value);
        while (at(',')) { pos++; params.push(identifier().value); }
      }
      if (new Set(params).size !== params.length) error('Function parameters must have distinct names.', token);
      take(')'); endLine();
      const body = block(['end']); take('end'); endLine();
      return node('function', token, { name, params, body });
    }
    error('Expected let, set, print, if, while, fn, or return.', token);
  }
  const body = block([]);
  return { type: 'program', body, span: tokens[0].span };
}
