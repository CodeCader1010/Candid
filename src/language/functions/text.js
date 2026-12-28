const textBuiltins = {
  len: { arity: 1, run: value => Array.from(requireText('len', value)).length },
  upper: { arity: 1, run: value => requireText('upper', value).toUpperCase() },
  lower: { arity: 1, run: value => requireText('lower', value).toLowerCase() },
  trim: { arity: 1, run: value => requireText('trim', value).trim() },
  reverse: { arity: 1, run: value => Array.from(requireText('reverse', value)).reverse().join('') },
  contains: { arity: 2, run: (value, search) => requireText('contains', value).includes(requireText('contains', search)) },
  starts: { arity: 2, run: (value, search) => requireText('starts', value).startsWith(requireText('starts', search)) },
  ends: { arity: 2, run: (value, search) => requireText('ends', value).endsWith(requireText('ends', search)) },
  replace: { arity: 3, run: (value, search, replacement) => {
    value = requireText('replace', value);
    search = requireText('replace', search);
    replacement = requireText('replace', replacement);
    return value.replace(search, () => replacement);
  } },
  slice: { arity: 3, run: (value, start, end) => Array.from(requireText('slice', value)).slice(requireInteger('slice', start), requireInteger('slice', end)).join('') }
};
