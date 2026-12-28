// Hash links make views and individual entries bookmarkable without a server.
const docs = window.ideDocs || [];
const changelogs = [...(window.ideChangelogs || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
const posts = [...(window.idePosts || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
const viewNames = ['playground', 'documentation', 'changelogs', 'updates'];

function entryId(entry, index) {
  return String(entry.id || ('post-' + index));
}

function makeList(container, entries, view, selectedId, showDate) {
  container.replaceChildren();
  entries.forEach((entry, index) => {
    const id = entryId(entry, index);
    const link = document.createElement('a');
    link.href = '#' + view + '/' + encodeURIComponent(id);
    link.className = 'browser-item';
    if (id === selectedId) link.setAttribute('aria-current', 'page');
    const title = document.createElement('span');
    title.textContent = entry.title;
    link.appendChild(title);
    const meta = showDate ? entry.date : entry.category;
    if (meta) {
      const label = document.createElement('small');
      label.textContent = meta;
      link.appendChild(label);
    }
    container.appendChild(link);
  });
  if (!entries.length) {
    const empty = document.createElement('p');
    empty.className = 'browser-item';
    empty.textContent = 'Nothing here yet.';
    container.appendChild(empty);
  }
}

function renderDocumentation(id) {
  const selected = docs.find((entry, index) => entryId(entry, index) === id) || docs[0];
  const selectedId = selected ? entryId(selected, docs.indexOf(selected)) : '';
  makeList(document.getElementById('docs-list'), docs, 'documentation', selectedId, false);
  const detail = document.getElementById('docs-detail');
  detail.replaceChildren();
  if (!selected) {
    const empty = document.createElement('p');
    empty.className = 'article-content';
    empty.textContent = 'No documentation yet.';
    detail.append(empty);
    return;
  }
  const category = document.createElement('p');
  category.className = 'eyebrow';
  category.textContent = selected.category || 'Documentation';
  const title = document.createElement('h2');
  title.textContent = selected.title;
  const content = document.createElement('div');
  content.className = 'article-content';
  renderSafeContent(content, selected.content);
  detail.append(category, title, content);
}

function renderChangelogs(id) {
  const selected = changelogs.find((entry, index) => entryId(entry, index) === id) || changelogs[0];
  const selectedId = selected ? entryId(selected, changelogs.indexOf(selected)) : '';
  makeList(document.getElementById('changelogs-list'), changelogs, 'changelogs', selectedId, true);
  const detail = document.getElementById('changelog-detail');
  detail.replaceChildren();
  if (!selected) {
    const empty = document.createElement('p');
    empty.className = 'changelog-body';
    empty.textContent = 'No changelogs yet.';
    detail.append(empty);
    return;
  }
  const date = document.createElement('time');
  date.className = 'eyebrow';
  date.dateTime = selected.date;
  date.textContent = selected.date;
  const title = document.createElement('h2');
  title.textContent = selected.title;
  const content = document.createElement('div');
  content.className = 'changelog-body';
  renderSafeContent(content, selected.content);
  detail.append(date, title, content);
}

function renderUpdates(id) {
  const selected = posts.find((entry, index) => entryId(entry, index) === id) || posts[0];
  const selectedId = selected ? entryId(selected, posts.indexOf(selected)) : '';
  makeList(document.getElementById('posts-list'), posts, 'updates', selectedId, true);
  const detail = document.getElementById('post-detail');
  detail.replaceChildren();
  if (!selected) {
    const empty = document.createElement('p');
    empty.className = 'post-body';
    empty.textContent = 'No updates yet.';
    detail.append(empty);
    return;
  }
  const date = document.createElement('time');
  date.className = 'eyebrow';
  date.dateTime = selected.date;
  date.textContent = selected.date;
  const title = document.createElement('h2');
  title.textContent = selected.title;
  const body = document.createElement('p');
  body.className = 'post-body';
  body.textContent = selected.body;
  detail.append(date, title, body);
}

function showView() {
  const parts = location.hash.slice(1).split('/');
  const requested = parts[0];
  const view = viewNames.includes(requested) && parts.length <= 2 ? requested : 'playground';
  let id = '';
  try {
    const decoded = decodeURIComponent(parts[1] || '');
    if (/^[A-Za-z0-9][A-Za-z0-9_.-]{0,127}$/.test(decoded)) id = decoded;
  } catch (_) {}
  viewNames.forEach(name => { document.getElementById(name).hidden = name !== view; });
  document.querySelectorAll('[data-view-link]').forEach(link => {
    if (link.dataset.viewLink === view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.getElementById('run').hidden = view !== 'playground';
  document.querySelector('.shortcut').hidden = view !== 'playground';
  if (view === 'documentation') renderDocumentation(id);
  if (view === 'changelogs') renderChangelogs(id);
  if (view === 'updates') renderUpdates(id);
}
window.addEventListener('hashchange', showView);
showView();