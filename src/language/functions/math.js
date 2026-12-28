const mathBuiltins = {
  abs: { arity: 1, run: value => Math.abs(requireNumber('abs', value)) },
  round: { arity: 1, run: value => Math.round(requireNumber('round', value)) },
  floor: { arity: 1, run: value => Math.floor(requireNumber('floor', value)) },
  ceil: { arity: 1, run: value => Math.ceil(requireNumber('ceil', value)) },
  sqrt: { arity: 1, run: value => {
    value = requireNumber('sqrt', value);
    if (value < 0) throw new Error('sqrt needs a non-negative number.');
    return Math.sqrt(value);
  } },
  trunc: { arity: 1, run: value => Math.trunc(requireNumber('trunc', value)) },
  sign: { arity: 1, run: value => Math.sign(requireNumber('sign', value)) },
  sin: { arity: 1, run: value => Math.sin(requireNumber('sin', value)) },
  cos: { arity: 1, run: value => Math.cos(requireNumber('cos', value)) },
  tan: { arity: 1, run: value => Math.tan(requireNumber('tan', value)) },
  min: { arity: 2, run: (a, b) => Math.min(requireNumber('min', a), requireNumber('min', b)) },
  max: { arity: 2, run: (a, b) => Math.max(requireNumber('max', a), requireNumber('max', b)) },
  pow: { arity: 2, run: (a, b) => Math.pow(requireNumber('pow', a), requireNumber('pow', b)) }
};
