# Manual verification checklist

- Open each view and a documentation, changelog, and update entry using its hash. Existing content should remain readable.
- Run the existing example and check that Clear removes both output and problems. Try `print(missing)` and click the resulting problem to select the line in the editor.
- Try long programs, deeply nested expressions and large text values: limits should stop execution without exposing a stack trace.
- Insert markup such as `<img src=x onerror=alert(1)>` or `<a href="javascript:alert(1)">link</a>` into a local documentation entry and confirm it cannot execute. Remove the test content afterward.
- Try malformed percent escapes, extra path segments, encoded slashes, and `javascript:` or `data:` in hash routes; the router should fall back safely.
- Confirm the theme picker starts closed, opens, filters, closes via Escape and outside click, and restores the chosen theme after reload. Test all listed themes.
- Check functions, recursion, and infinite loops using `tests/compiler-manual.md`. A terminable execution worker is not implemented yet.
