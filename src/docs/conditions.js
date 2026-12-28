window.ideDocs = window.ideDocs || [];
window.ideDocs.push({
  id: 'conditions', title: 'Conditions and blocks', category: 'Language reference',
  content: `<p>Use <code>if</code> to run instructions when a boolean condition is true. Add any number of <code>elif</code> branches and an optional <code>else</code>. Only the first matching branch runs. Close every block with <code>end</code>.</p>
    <pre><code>let score = 15
if score &gt;= 20
  print("Excellent")
elif score &gt;= 10
  print("Passed")
else
  print("Try again")
end</code></pre>
    <p>Blocks can be nested. Indentation helps readability but does not determine the block; <code>end</code> does. Variables set inside a block are available afterward if that branch ran. Later <code>elif</code> conditions are not evaluated after a branch has matched or when the enclosing block is inactive.</p>`
});
