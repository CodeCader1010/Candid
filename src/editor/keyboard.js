code.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { event.preventDefault(); suggestions.hidden = true; run(); return; }
  if (!suggestions.hidden) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      selected = (selected + (event.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length;
      renderSuggestions();
      return;
    }
    if (event.key === 'Tab' || event.key === 'Enter') { event.preventDefault(); chooseSuggestion(selected); return; }
    if (event.key === 'Escape') { event.preventDefault(); suggestions.hidden = true; return; }
  }
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const start = code.selectionStart;
  const end = code.selectionEnd;
  const pairs = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'" };
  if (event.key === 'Tab') {
    event.preventDefault();
    code.setRangeText('  ', start, end, 'end');
  } else if (event.key === 'Backspace' && start === end && start > 0 && pairs[code.value[start - 1]] === code.value[start]) {
    event.preventDefault();
    code.setRangeText('', start - 1, start + 1, 'end');
    showSuggestions();
  } else if (start === end && [')', ']', '}', '"', "'"].includes(event.key) && code.value[start] === event.key) {
    event.preventDefault();
    code.setSelectionRange(start + 1, start + 1);
  } else if (pairs[event.key]) {
    event.preventDefault();
    const selection = code.value.slice(start, end);
    code.setRangeText(event.key + selection + pairs[event.key], start, end, 'end');
    code.setSelectionRange(start + 1, start + 1 + selection.length);
    updateLineNumbers();
    suggestions.hidden = true;
  }
});
