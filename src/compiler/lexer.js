function lex(source) {
  if (source.length > 100000) throw new LexError('L001', 'Program exceeds the 100,000 character limit.');
  const tokens = [];
  let i = 0, line = 1, column = 1;
  function advance() {
    const c = source[i++];
    if (c === '\n') { line++; column = 1; } else column++;
    return c;
  }
  function add(type, value, start, startLine, startColumn) {
    tokens.push({ type, value, span: { start, end: i, line: startLine, column: startColumn, endLine: line, endColumn: column } });
    if (tokens.length > 30000) throw new LexError('L002', 'Program has too many tokens.', tokens[tokens.length - 1].span);
  }
  while (i < source.length) {
    const start = i, l = line, c = column, ch = source[i];
    if (ch === ' ' || ch === '\t' || ch === '\r') { advance(); continue; }
    if (ch === '#') { while (i < source.length && source[i] !== '\n') advance(); continue; }
    if (ch === '\n') { advance(); add('newline', '\n', start, l, c); continue; }
    if (/[A-Za-z_]/.test(ch)) {
      while (i < source.length && /[A-Za-z0-9_]/.test(source[i])) advance();
      add('word', source.slice(start, i), start, l, c); continue;
    }
    if (/\d/.test(ch) || (ch === '.' && /\d/.test(source[i + 1] || ''))) {
      const match = source.slice(i).match(/^(?:\d+\.?\d*|\.\d+)/)[0];
      for (let j = 0; j < match.length; j++) advance();
      const value = Number(match);
      if (!Number.isFinite(value)) throw new LexError('L003', 'Number is too large.', { start, end: i, line: l, column: c, endLine: line, endColumn: column });
      add('number', value, start, l, c); continue;
    }
    if (ch === '"' || ch === "'") {
      const quote = advance(); let value = '', closed = false;
      while (i < source.length && source[i] !== '\n') {
        const next = advance();
        if (next === quote) { closed = true; break; }
        if (next === '\\') {
          if (i >= source.length || source[i] === '\n' || source[i] === '\r') throw new LexError('L004', 'Unknown or unfinished escape sequence.', { start, end: i, line: l, column: c, endLine: line, endColumn: column });
          const escaped = advance();
          const escapes = { n: '\n', t: '\t', r: '\r', '\\': '\\', '"': '"', "'": "'" };
          if (!Object.prototype.hasOwnProperty.call(escapes, escaped)) throw new LexError('L004', 'Unknown or unfinished escape sequence.', { start, end: i, line: l, column: c, endLine: line, endColumn: column });
          value += escapes[escaped];
        } else value += next;
      }
      if (!closed) throw new LexError('L005', 'Missing closing quote.', { start, end: i, line: l, column: c, endLine: line, endColumn: column });
      add('string', value, start, l, c); continue;
    }
    const operator = source.slice(i).match(/^(==|!=|<=|>=|[+\-*/%()<>=,:])/);
    if (operator) { for (const _ of operator[0]) advance(); add('symbol', operator[0], start, l, c); continue; }
    advance();
    throw new LexError('L006', 'Unexpected character: ' + ch, { start, end: i, line: l, column: c, endLine: line, endColumn: column });
  }
  add('eof', '', i, line, column);
  return tokens;
}
