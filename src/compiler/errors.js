class CandidError extends Error {
  constructor(code, message, span, hint = '') {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.span = span || null;
    this.hint = hint;
  }
}
class LexError extends CandidError {}
class ParseError extends CandidError {}
class CandidTypeError extends CandidError {}
class RuntimeError extends CandidError {}
class RecursionError extends RuntimeError {}
class TimeoutError extends RuntimeError {}
