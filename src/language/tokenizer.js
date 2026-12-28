// Expressions are parsed rather than executed as JavaScript.
function tokenize(text) {
  if (text.length > 4096) throw new Error('Expression exceeds the 4,096 character limit.');
  const tokens = [];
  let i = 0;
  while (i < text.length) {
    if (/\s/.test(text[i])) { i++; continue; }
    const rest = text.slice(i);
    const number = rest.match(/^(?:\d+\.?\d*|\.\d+)/);
    if (number) { tokens.push({ type: 'number', value: Number(number[0]) }); i += number[0].length; continue; }
    const word = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/);
    if (word) { tokens.push({ type: 'word', value: word[0] }); i += word[0].length; continue; }
    if (text[i] === '"' || text[i] === "'") {
      const quote = text[i++];
      let value = '';
      let closed = false;
      while (i < text.length) {
        if (text[i] === quote) { i++; closed = true; break; }
        if (text[i] === '\\') {
          i++;
          if (i >= text.length) throw new Error('Unfinished string.');
          const escapes = { n: '\n', t: '\t', r: '\r', '\\': '\\', '"': '"', "'": "'" };
          if (!Object.prototype.hasOwnProperty.call(escapes, text[i])) throw new Error('Unknown escape sequence: \\' + text[i]);
          value += escapes[text[i++]];
        } else { value += text[i++]; }
      }
      if (!closed) throw new Error('Missing closing quote.');
      tokens.push({ type: 'string', value });
      continue;
    }
    const operator = rest.match(/^(==|!=|<=|>=|[+\-*/%()<>,])/);
    if (operator) { tokens.push({ type: 'operator', value: operator[0] }); i += operator[0].length; continue; }
    throw new Error('Unexpected character: ' + text[i]);
  }
  return tokens;
}
