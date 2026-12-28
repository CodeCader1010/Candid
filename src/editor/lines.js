function updateLineNumbers() {
  const count = code.value.split('\n').length;
  lineNumbers.textContent = Array.from({ length: count }, (_, index) => index + 1).join('\n');
}
updateLineNumbers();
code.addEventListener('input', updateLineNumbers);
code.addEventListener('scroll', () => { lineNumbers.scrollTop = code.scrollTop; });
