window.ideDocs = window.ideDocs || [];
window.ideDocs.push({
  id: 'math-functions', title: 'More numeric functions', category: 'Built-in functions',
  content: `<p>Numeric functions require numbers. Arguments are separated by commas.</p>
    <pre><code>print(min(3, 8))
print(max(3, 8))
print(pow(2, 3))
print(trunc(-2.9))
print(sign(-42))
print(sin(0))
print(cos(0))
print(tan(0))</code></pre>
    <p><code>min</code> and <code>max</code> compare two numbers; <code>pow</code> raises the first to the power of the second. <code>trunc</code> removes the fractional part toward zero, and <code>sign</code> returns -1, 0, or 1.</p>
    <p><code>sin</code>, <code>cos</code>, and <code>tan</code> take angles in radians. Results that are not finite numbers produce an error.</p>`
});
