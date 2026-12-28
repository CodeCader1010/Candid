window.ideDocs = window.ideDocs || [];
window.ideDocs.push({
  id: 'logic', title: 'Boolean logic', category: 'Language reference',
  content: `<p>Combine booleans with <code>and</code>, <code>or</code>, and <code>not</code>. They require boolean operands.</p>
    <pre><code>let ready = true
print(ready and 5 &gt; 3)
print(not ready or false)</code></pre>
    <p>Comparisons are evaluated before <code>not</code>, then <code>and</code>, then <code>or</code>. Use parentheses to change the order. Both operands of <code>and</code> and <code>or</code> are evaluated, even if the first determines the result.</p>`
});
