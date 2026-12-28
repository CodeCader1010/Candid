let matches = [];
let selected = 0;
let prefixStart = 0;
function showSuggestions() {
  if (code.selectionStart !== code.selectionEnd) { suggestions.hidden = true; return; }
  const before = code.value.slice(0, code.selectionStart);
  const prefix = before.match(/[A-Za-z_][A-Za-z0-9_]*$/)?.[0];
  if (!prefix) { suggestions.hidden = true; return; }
  matches = keywords.filter(word => word.startsWith(prefix) && word !== prefix);
  prefixStart = code.selectionStart - prefix.length;
  selected = 0;
  renderSuggestions();
}
function renderSuggestions() {
  suggestions.replaceChildren();
  suggestions.hidden = !matches.length;
  matches.forEach((word, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = word;
    button.classList.toggle('active', index === selected);
    button.addEventListener('mousedown', event => event.preventDefault());
    button.addEventListener('click', () => chooseSuggestion(index));
    suggestions.appendChild(button);
  });
}
function chooseSuggestion(index) {
  code.setRangeText(matches[index], prefixStart, code.selectionStart, 'end');
  suggestions.hidden = true;
  code.focus();
}
code.addEventListener('input', showSuggestions);
code.addEventListener('click', () => { suggestions.hidden = true; });
code.addEventListener('blur', () => { setTimeout(() => { suggestions.hidden = true; }, 150); });
