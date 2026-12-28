const code = document.getElementById('code');
const output = document.getElementById('output');
const status = document.getElementById('status');
const suggestions = document.getElementById('suggestions');
const lineNumbers = document.getElementById('line-numbers');
const example = `let name = "world"

print("Hello, " + name + "!")`;
code.value = example;

document.getElementById('run').addEventListener('click', run);
document.getElementById('clear').addEventListener('click', () => {
  output.textContent = 'Your output will appear here.';
  output.classList.remove('error');
  clearProblems();
  status.textContent = 'Ready to run';
});
document.getElementById('example').addEventListener('click', () => {
  if (code.value !== example && !confirm('Replace your code with the example?')) return;
  code.value = example;
  updateLineNumbers();
  suggestions.hidden = true;
  code.focus();
});
