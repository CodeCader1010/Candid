# Compiler migration checks

Use the Playground to check these programs. The examples are not loaded into the editor automatically.

## Recursion and lexical scope

```text
l

```

The output should be `240`. Also check a function nested inside another function can access its enclosing parameters.

## Execution limits

```text
while true
end
```

The step limit should stop execution with a diagnostic. Check a recursive function without a base case also stops with a call-depth diagnostic. Check the diagnostic selects its line, and that output printed before a runtime error remains visible.

## Parser and compatibility

Check the original example, nested `if`/`elif`/`else`, strings with escapes, comments, built-in calls with multiple arguments, and invalid syntax. Run a program containing an unterminated escape immediately before a newline; its diagnostic must not consume the following line. Check an unused invalid branch is rejected during parsing.

## Security and interface

Follow `docs/verification.md` for sanitizer, malicious hash, and theme checks. Also confirm the theme selector opens, filters, closes with Escape and outside clicks, stays hidden by default, and restores a selection on reload.
