// Diagnostics are created with DOM APIs so program text is never interpreted as HTML.
(function () {
  const list = document.getElementById('problems-list');
  const count = document.getElementById('problems-count');
  const editor = document.getElementById('code');

  window.clearProblems = function () {
    list.replaceChildren();
    count.textContent = '0';
  };

  window.showProblem = function (line, message) {
    clearProblems();
    count.textContent = '1';
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Line ' + line + ': ' + message;
    button.addEventListener('click', function () {
      const lines = editor.value.split('\n');
      let offset = 0;
      for (let i = 0; i < line - 1 && i < lines.length; i++) offset += lines[i].length + 1;
      editor.focus();
      editor.setSelectionRange(offset, offset + (lines[line - 1] || '').length);
    });
    item.appendChild(button);
    list.appendChild(item);
  };
})();
