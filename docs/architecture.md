# Architecture and migration status

The application uses ordered scripts and retains the `window.ideDocs`, `window.ideChangelogs`, and `window.idePosts` content registries. The Playground now loads `src/compiler/errors.js` and `src/compiler/lexer.js`, `compiler/parser.js`, and `runtime/interpreter.js` instead of the old expression evaluator and line-oriented runtime. The parser builds an AST; the interpreter supports lexical function environments, recursion and bounded while loops. Existing text and math built-ins remain in `src/language`.

This migration is incomplete. The AST is not statically typed and there is no type-checking pass, strict-mode toggle, worker isolation, automated test suite, or full target folder reorganization. Execution remains on the main thread, so step limits are not an isolation boundary. `tests/compiler-manual.md` contains preliminary checks. Existing content and the playground example remain unchanged.
