// Content entries are project-authored, but are still treated as untrusted markup.
(function () {
  const allowed = new Set(['p', 'pre', 'code', 'ul', 'ol', 'li', 'span', 'strong', 'em', 'kbd', 'a', 'br']);
  const discarded = new Set(['script', 'style', 'iframe', 'object', 'embed', 'svg', 'math', 'template']);

  function safeHref(value) {
    try {
      const url = new URL(value, location.href);
      return ['http:', 'https:', 'mailto:'].includes(url.protocol) ? url.href : null;
    } catch (_) {
      return null;
    }
  }

  function copy(node, parent) {
    if (node.nodeType === Node.TEXT_NODE) {
      parent.appendChild(document.createTextNode(node.nodeValue));
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const tag = node.localName.toLowerCase();
    if (discarded.has(tag)) return;
    if (!allowed.has(tag)) {
      Array.from(node.childNodes).forEach(child => copy(child, parent));
      return;
    }
    const element = document.createElement(tag);
    if (tag === 'span' && node.classList.contains('changelog-tag')) element.className = 'changelog-tag';
    if (tag === 'a') {
      const href = node.getAttribute('href');
      const safe = href && safeHref(href);
      if (safe) {
        element.href = safe;
        element.rel = 'noopener noreferrer';
      }
    }
    Array.from(node.childNodes).forEach(child => copy(child, element));
    parent.appendChild(element);
  }

  window.renderSafeContent = function (container, markup) {
    const parsed = new DOMParser().parseFromString(String(markup || ''), 'text/html');
    const fragment = document.createDocumentFragment();
    Array.from(parsed.body.childNodes).forEach(child => copy(child, fragment));
    container.replaceChildren(fragment);
  };
})();
