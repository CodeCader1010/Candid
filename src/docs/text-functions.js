window.ideDocs = window.ideDocs || [];
window.ideDocs.push({
  id: 'text-functions', title: 'Working with text', category: 'Built-in functions',
  content: `<p>Text functions require text arguments. Use commas to separate arguments, and nest calls inside expressions.</p>
    <pre><code>print(reverse("hello"))
print(contains("hello", "ell"))
print(starts("hello", "he"))
print(ends("hello", "lo"))
print(replace("red red", "red", "blue"))
print(slice("hello", 1, 4))</code></pre>
    <p><code>contains</code>, <code>starts</code>, and <code>ends</code> return booleans. <code>replace</code> replaces the first occurrence; replacement text is treated literally.</p>
    <p><code>slice(text, start, end)</code> uses zero-based Unicode code point positions, including the start but excluding the end. Negative positions count from the end. <code>reverse</code> reverses Unicode code points, not necessarily whole displayed characters.</p>`
});
