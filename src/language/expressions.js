function evaluate(text, variables) {
  const tokens = tokenize(text);
  if (tokens.length > 256) throw new Error('Expression exceeds the 256 token limit.');
  let position = 0;
  const peek = () => tokens[position]?.value;
  const isWord = word => tokens[position]?.type === 'word' && peek() === word;
  function primary() {
    const token = tokens[position++];
    if (!token) throw new Error('Expected a value.');
    if (token.value === '(' && token.type === 'operator') {
      const value = logicalOr();
      if (peek() !== ')') throw new Error('Missing closing parenthesis.');
      position++;
      return value;
    }
    if (token.type === 'number' || token.type === 'string') return token.value;
    if (token.type === 'word') {
      if (token.value === 'true') return true;
      if (token.value === 'false') return false;
      if (builtinNames.includes(token.value)) {
        if (peek() !== '(') throw new Error(token.value + ' needs parentheses.');
        position++;
        const argumentsList = [];
        if (peek() !== ')') {
          argumentsList.push(logicalOr());
          while (peek() === ',' && tokens[position]?.type === 'operator') {
            position++;
            argumentsList.push(logicalOr());
          }
        }
        if (peek() !== ')' || tokens[position]?.type !== 'operator') throw new Error('Missing closing parenthesis.');
        position++;
        return callBuiltin(token.value, argumentsList);
      }
      if (!variables.has(token.value)) throw new Error('Unknown variable: ' + token.value);
      return variables.get(token.value);
    }
    throw new Error('Expected a value.');
  }
  function unary() {
    if (tokens[position]?.type === 'operator' && (peek() === '-' || peek() === '+')) {
      const op = tokens[position++].value;
      const value = unary();
      if (typeof value !== 'number') throw new Error('A sign needs a number.');
      return op === '-' ? -value : value;
    }
    return primary();
  }
  function multiplication() {
    let value = unary();
    while (tokens[position]?.type === 'operator' && ['*', '/', '%'].includes(peek())) {
      const op = tokens[position++].value;
      const right = unary();
      if (typeof value !== 'number' || typeof right !== 'number') throw new Error('Multiplication, division, and remainder need numbers.');
      if ((op === '/' || op === '%') && right === 0) throw new Error('Cannot divide by zero.');
      if (op === '*') value *= right;
      else if (op === '/') value /= right;
      else value %= right;
    }
    return value;
  }
  function addition() {
    let value = multiplication();
    while (tokens[position]?.type === 'operator' && ['+', '-'].includes(peek())) {
      const op = tokens[position++].value;
      const right = multiplication();
      if (op === '+' && (typeof value === 'string' || typeof right === 'string')) {
        const leftText = String(value);
        const rightText = String(right);
        if (leftText.length + rightText.length > 65536) throw new Error('Text exceeds the 65,536 character limit.');
        value = leftText + rightText;
      } else {
        if (typeof value !== 'number' || typeof right !== 'number') throw new Error('Math needs numbers.');
        value = op === '+' ? value + right : value - right;
      }
    }
    return value;
  }
  function comparison() {
    let value = addition();
    while (tokens[position]?.type === 'operator' && ['==', '!=', '<', '>', '<=', '>='].includes(peek())) {
      const op = tokens[position++].value;
      const right = addition();
      if (op === '==') value = value === right;
      else if (op === '!=') value = value !== right;
      else {
        if (typeof value !== typeof right || !['number', 'string'].includes(typeof value)) throw new Error('Compare two numbers or two pieces of text.');
        if (op === '<') value = value < right;
        if (op === '>') value = value > right;
        if (op === '<=') value = value <= right;
        if (op === '>=') value = value >= right;
      }
    }
    return value;
  }
  function logicalNot() {
    if (isWord('not')) {
      position++;
      const value = logicalNot();
      if (typeof value !== 'boolean') throw new Error('not needs a boolean.');
      return !value;
    }
    return comparison();
  }
  function logicalAnd() {
    let value = logicalNot();
    while (isWord('and')) {
      position++;
      const right = logicalNot();
      if (typeof value !== 'boolean' || typeof right !== 'boolean') throw new Error('and needs two booleans.');
      value = value && right;
    }
    return value;
  }
  function logicalOr() {
    let value = logicalAnd();
    while (isWord('or')) {
      position++;
      const right = logicalAnd();
      if (typeof value !== 'boolean' || typeof right !== 'boolean') throw new Error('or needs two booleans.');
      value = value || right;
    }
    return value;
  }
  const result = logicalOr();
  if (position < tokens.length) throw new Error('Unexpected token: ' + tokens[position].value);
  if (typeof result === 'number' && !Number.isFinite(result)) throw new Error('Number is too large.');
  return result;
}
