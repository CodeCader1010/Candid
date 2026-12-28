// Add topics to this list or create another file and load it before src/views.js.
window.ideDocs = window.ideDocs || [];
window.ideDocs.push(
  {
    id: 'getting-started', title: 'Getting started', category: 'Basics',
    content: `<p>Write one instruction per line. Click Run to start from the first line. The output appears on the right.</p>
      <pre><code>print("Hello, world!")</code></pre>
      <p>Empty lines are ignored. A line starting with <code>#</code> is a comment.</p>`
  },
  {
    id: 'variables', title: 'Variables', category: 'Basics',
    content: `<p>Use <code>let</code> to save a value and use its name later. Running again starts with a fresh set of variables.</p>
      <pre><code>let name = "Alex"
let score = 10
print(name)
print(score)</code></pre>
      <p>Names start with a letter or underscore and can contain letters, numbers, and underscores. Keywords and built-in function names cannot be used as names. Using <code>let</code> again replaces the old value. Use <code>set</code> to update an existing variable; it reports an error if the variable does not exist.</p>
      <pre><code>let score = 10
set score = score + 5
print(score)</code></pre>`
  },
  {
    id: 'values', title: 'Values and text', category: 'Basics',
    content: `<p>Values can be numbers, text in single or double quotes, or the booleans <code>true</code> and <code>false</code>. Use <code>+</code> to join text with another value.</p>
      <pre><code>let greeting = "Hello, "
print(greeting + "Alex!")
print(true)</code></pre>
      <p>Text supports escapes such as <code>\\n</code> (new line), <code>\\t</code> (tab), <code>\\r</code>, <code>\\\\</code>, <code>\\"</code>, and <code>\\'</code>.</p>`
  }
);
