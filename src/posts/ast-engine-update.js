window.idePosts = window.idePosts || [];
window.idePosts.push({
  id: 'ast-engine-and-themes',
  title: 'New AST engine, themes, and safety upgrades',
  date: '2026-12-28',
  body: 'Candid just got a pretty big under-the-hood upgrade. Instead of reading lines one by one, the Playground now runs through a real lexer, AST parser, and bounded interpreter—which means functions, lexical scopes, recursion, and while loops actually work now. I also added a Problems panel for clearer errors, a sanitizer for safer rendering, and a bottom-right theme picker with 10 dark themes (plus the default light theme). Still working on static type checking, Web Worker isolation, and cleaning up the folder layout, so more to come soon!'
});