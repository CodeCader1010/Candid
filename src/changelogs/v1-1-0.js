window.ideChangelogs = window.ideChangelogs || [];
window.ideChangelogs.push({
  id: 'v1-1-0',
  title: 'v1.1.0',
  date: '2026-12-28',
  content: `
    <p><span class="changelog-tag">Release</span>Major execution engine, theming, and safety update.</p>
    <ul>
      <li><span class="changelog-tag">Engine</span>Added a lexer, AST parser, and bounded interpreter with support for functions, lexical environments, recursion, and <code>while</code> loops.</li>
      <li><span class="changelog-tag">UI</span>Added a bottom-right searchable theme picker with 10 dark themes (Dark, One Dark Pro, Dracula, Monokai, Night Owl, GitHub Dark, Tokyo Night, Catppuccin Mocha, Nord, Solarized Dark) and <code>localStorage</code> persistence.</li>
      <li><span class="changelog-tag">Errors</span>Added structured error handling and a Problems panel.</li>
      <li><span class="changelog-tag">Security</span>Added HTML sanitization for rendered content and execution bounds to guard against runaway loops and deep recursion.</li>
      <li><span class="changelog-tag">Docs</span>Added <code>docs/architecture.md</code>, <code>docs/security.md</code>, <code>docs/verification.md</code>, and manual compiler test notes in <code>tests/compiler-manual.md</code>.</li>
      <li><span class="changelog-tag">Note</span>Static type checking, Web Worker isolation, and finishing the folder migration are still in progress.</li>
    </ul>
  `
});