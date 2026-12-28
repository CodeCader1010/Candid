window.ideDocs = window.ideDocs || [];
window.ideDocs.push({
  id: 'conversion', title: 'Conversion and types', category: 'Language reference',
  content: `<p>Use <code>text(value)</code> to turn a value into text and <code>type(value)</code> to get <code>text</code>, <code>number</code>, or <code>boolean</code>.</p>
    <pre><code>print(text(42))
print(number(" 12.5 ") + 1)
print(type(true))</code></pre>
    <p><code>number</code> accepts a number or decimal text, optionally with a sign and surrounding whitespace. Invalid numeric text and booleans produce an error.</p>`
});
