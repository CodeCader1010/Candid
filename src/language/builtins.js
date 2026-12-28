function requireText(name, value) {
  if (typeof value !== 'string') throw new Error(name + ' needs text.');
  return value;
}

function requireNumber(name, value) {
  if (typeof value !== 'number') throw new Error(name + ' needs a number.');
  return value;
}

function requireInteger(name, value) {
  if (!Number.isSafeInteger(value)) throw new Error(name + ' needs safe integer positions.');
  return value;
}

const conversionBuiltins = {
  type: { arity: 1, run: value => typeof value === 'string' ? 'text' : typeof value === 'boolean' ? 'boolean' : 'number' },
  text: { arity: 1, run: value => String(value) },
  number: { arity: 1, run: value => {
    if (typeof value === 'number') return value;
    if (typeof value !== 'string' || !/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(value.trim())) throw new Error('number needs numeric text or a number.');
    return Number(value.trim());
  } }
};

const builtins = { ...textBuiltins, ...mathBuiltins, ...conversionBuiltins };
function callBuiltin(name, argumentsList) {
  const builtin = builtins[name];
  if (argumentsList.length !== builtin.arity) throw new Error(name + ' needs ' + builtin.arity + (builtin.arity === 1 ? ' argument.' : ' arguments.'));
  const result = builtin.run(...argumentsList);
  if (typeof result === 'number' && !Number.isFinite(result)) throw new Error('Result is not a finite number.');
  return result;
}
