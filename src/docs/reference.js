window.ideDocs = window.ideDocs || [];
window.ideDocs.push(
  {
    id: 'math', title: 'Math', category: 'Language reference',
    content: `<p>Use <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, and <code>%</code>. Multiplication, division, and remainder come before addition and subtraction. Parentheses change the order.</p>
      <pre><code>print(2 + 3 * 4)
print((2 + 3) * 4)
print(-5 / 2)
print(10 % 3)</code></pre>
      <p><code>%</code> gives the remainder, with the sign of the left operand. Division or remainder by zero produces an error.</p>`
  },
  {
    id: 'built-in-functions', title: 'Built-in functions', category: 'Language reference',
    content: `<p>Built-in functions take expressions in parentheses and can be used anywhere a value is expected. Some take multiple arguments separated by commas.</p>
      <pre><code>print(len("Hello"))
print(upper("Hello"))
print(lower("HELLO"))
print(abs(-5))
print(round(2.6))</code></pre>
      <p><code>len</code> counts Unicode code points; <code>upper</code> and <code>lower</code> change case; <code>trim</code> removes surrounding whitespace.</p>
      <p><code>abs</code> returns the absolute value; <code>round</code> rounds to the nearest integer (halfway values toward positive infinity); <code>floor</code> rounds down; <code>ceil</code> rounds up; and <code>sqrt</code> returns the square root of a non-negative number.</p>
      <pre><code>print(trim("  hello  "))
print(floor(2.9))
print(ceil(2.1))
print(sqrt(25))</code></pre>
      <p>Text functions require text, and numeric functions require numbers. See Working with text and More numeric functions for additional functions, and Conversion and types for <code>text</code>, <code>number</code>, and <code>type</code>. Built-in names are reserved and cannot be used as variables.</p>`
  },
  {
    id: 'comparisons', title: 'Comparisons', category: 'Language reference',
    content: `<p>Compare values with <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, and <code>&gt;=</code>. The result is <code>true</code> or <code>false</code>.</p>
      <pre><code>print(5 &gt; 3)
print("cat" == "dog")</code></pre>
      <p>Ordering comparisons require two numbers or two pieces of text. Equality checks both value and type.</p>`
  },
  {
    id: 'editor', title: 'Editor shortcuts', category: 'Editor',
    content: `<p><kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>Enter</kbd> runs your code. Typing a keyword shows suggestions; use the arrow keys and <kbd>Tab</kbd> or <kbd>Enter</kbd> to select one, or <kbd>Esc</kbd> to dismiss.</p>
      <p>Quotes and brackets close automatically. Select text first to wrap it. <kbd>Tab</kbd> inserts two spaces when suggestions are closed.</p>
      <p>Reset example replaces your code after confirmation. Clear removes the output.</p>`
  },
  {
    id: 'errors-and-limits', title: 'Errors and limits', category: 'Reference',
    content: `<p>If something goes wrong, execution stops and the output shows the line number and error. Earlier printed results remain visible.</p>
      <p>This browser interpreter supports <code>let</code>, <code>set</code>, <code>print</code>, conditional blocks, <code>while</code>, functions declared with <code>fn</code>, <code>return</code>, logical operators, and built-in functions. Execution and function depth are limited. File access is not supported. Square and curly brackets are editor conveniences, not language syntax.</p>`
  }
);
