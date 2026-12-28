# Candid

A browser-based IDE and playground for the Candid language. Made by a solo student in his free time—just building, testing, and figuring things out as I go.

## What's in here
- **Playground:** Editor with line numbers, keyword suggestions, `Ctrl` / `Cmd` + `Enter` to run, and an output panel.
- **Documentation:** Topics covering basics, language reference, conditions, logic, conversion, keywords, and text/math functions.
- **Changelogs:** Versioned release notes (`#changelogs/<id>`).
- **Updates:** Posts and news (`#updates/<id>`).

## Project layout
- `index.html`, `styles.css`, `script.js`
- `src/language/` — tokenizer, expressions, runtime, builtins, text & math functions
- `src/editor/` — line numbers, suggestions, keyboard handling
- `src/docs/` — documentation entries (`window.ideDocs`)
- `src/changelogs/` — changelog entries (`window.ideChangelogs`)
- `src/posts/` — update posts (`window.idePosts`)
- `src/views.js` — hash routing and list/detail rendering

## Running it
Open `index.html` directly or serve the folder with any static HTTP server. No build step required.

## Adding entries
- **Changelogs:** Create a file under `src/changelogs/` that pushes `{ id, title, date, content }` to `window.ideChangelogs`, then add its `<script>` tag to `index.html` before `src/views.js`.
- **Docs & Updates:** Same pattern under `src/docs/` (`window.ideDocs`) and `src/posts/` (`window.idePosts`).

## Security and migration

See [security guidance](docs/security.md), [architecture and migration status](docs/architecture.md), and the [verification checklist](docs/verification.md). The Playground uses an AST interpreter with functions, recursion and bounded while loops. Static type checking, worker isolation and the full modular migration remain future work; see [compiler checks](tests/compiler-manual.md).

## License & notice
Not open source — all rights reserved. Do not copy, rehost, or redistribute without permission.
This repo is only for viewing the project code. Keep local config, `.env` files, and secrets out of version control (`.gitignore` is in place for that).