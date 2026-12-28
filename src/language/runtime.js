function run() {
  const variables = new Map();
  const lines = code.value.split(/\r?\n/);
  const printed = [];
  const blocks = [];
  let active = true;
  let outputLength = 0;
  output.classList.remove('error');
  clearProblems();
  function fail(line, message) {
    output.textContent = (printed.length ? printed.join('\n') + '\n\n' : '') + 'Line ' + line + ': ' + message;
    output.classList.add('error');
    status.textContent = 'Stopped on line ' + line;
    showProblem(line, message);
  }
  if (code.value.length > 100000) {
    fail(1, 'Program exceeds the 100,000 character limit.');
    return;
  }
  if (lines.length > 2000) {
    fail(2001, 'Program exceeds the 2,000 line limit.');
    return;
  }
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith('#')) continue;
    try {
      if (/^if\b/.test(line)) {
        const expression = line.slice(2).trim();
        if (!expression) throw new Error('if needs a condition.');
        const condition = active ? evaluate(expression, variables) : false;
        if (active && typeof condition !== 'boolean') throw new Error('if needs a boolean condition.');
        blocks.push({ parentActive: active, branchTaken: condition, elseSeen: false, line: i + 1 });
        active = active && condition;
      } else if (/^elif\b/.test(line)) {
        const block = blocks[blocks.length - 1];
        if (!block) throw new Error('elif needs a matching if.');
        if (block.elseSeen) throw new Error('elif cannot come after else.');
        const expression = line.slice(4).trim();
        if (!expression) throw new Error('elif needs a condition.');
        const condition = block.parentActive && !block.branchTaken ? evaluate(expression, variables) : false;
        if (typeof condition !== 'boolean') throw new Error('elif needs a boolean condition.');
        active = block.parentActive && !block.branchTaken && condition;
        block.branchTaken = block.branchTaken || condition;
      } else if (line === 'else') {
        const block = blocks[blocks.length - 1];
        if (!block) throw new Error('else needs a matching if.');
        if (block.elseSeen) throw new Error('Only one else is allowed per if.');
        block.elseSeen = true;
        active = block.parentActive && !block.branchTaken;
      } else if (line === 'end') {
        const block = blocks.pop();
        if (!block) throw new Error('end needs a matching if.');
        active = block.parentActive;
      } else if (active) {
        const declaration = line.match(/^(let|set)\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
        if (declaration) {
          const [, operation, name, expression] = declaration;
          if (keywords.includes(name)) throw new Error('That name is reserved.');
          if (operation === 'set' && !variables.has(name)) throw new Error('Unknown variable: ' + name);
          variables.set(name, evaluate(expression, variables));
        } else if (/^print\b/.test(line)) {
          const value = String(evaluate(line.slice(5).trim(), variables));
          const nextLength = outputLength + value.length + (printed.length ? 1 : 0);
          if (nextLength > 65536) throw new Error('Output exceeds the 65,536 character limit.');
          printed.push(value);
          outputLength = nextLength;
        } else {
          throw new Error('Expected let, set, print, or if.');
        }
      }
    } catch (error) {
      fail(i + 1, error.message);
      return;
    }
  }
  if (blocks.length) {
    fail(blocks[blocks.length - 1].line, 'if needs a matching end.');
    return;
  }
  output.textContent = printed.length ? printed.join('\n') : 'Program finished without output.';
  status.textContent = 'Finished';
}
