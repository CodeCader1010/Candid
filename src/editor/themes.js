(function () {
  const STORAGE_KEY = 'candid.theme';

  const THEMES = [
    {
      id: 'light',
      name: 'Light (Default)',
      vars: {
        '--bg': '#f8f9fb',
        '--surface': '#ffffff',
        '--surface-alt': '#fafbfc',
        '--surface-hover': '#f0f2f5',
        '--surface-active': '#e9edf2',
        '--border': '#e5e7eb',
        '--border-soft': '#edf0f2',
        '--text': '#252a32',
        '--text-strong': '#454b55',
        '--text-muted': '#777f8b',
        '--text-subtle': '#9299a5',
        '--accent': '#252a32',
        '--accent-hover': '#444b56',
        '--accent-text': '#ffffff',
        '--focus-ring': '#e8edf4',
        '--dot-code': '#a4adbd',
        '--dot-output': '#b7d1bf',
        '--error': '#b34c4c',
        '--shadow': '0 2px 8px #20293808',
        '--popup-shadow': '0 10px 30px #20293826'
      }
    },
    {
      id: 'dark',
      name: 'Dark',
      vars: {
        '--bg': '#111317',
        '--surface': '#181b20',
        '--surface-alt': '#14171c',
        '--surface-hover': '#22262e',
        '--surface-active': '#2a2f3a',
        '--border': '#2a2f3a',
        '--border-soft': '#22262f',
        '--text': '#e6e9ef',
        '--text-strong': '#f3f4f6',
        '--text-muted': '#a1a8b3',
        '--text-subtle': '#78808c',
        '--accent': '#e6e9ef',
        '--accent-hover': '#cbd2dc',
        '--accent-text': '#111317',
        '--focus-ring': '#2c3340',
        '--dot-code': '#7c8798',
        '--dot-output': '#68b684',
        '--error': '#e06c75',
        '--shadow': '0 4px 16px #00000040',
        '--popup-shadow': '0 14px 36px #00000070'
      }
    },
    {
      id: 'one-dark-pro',
      name: 'One Dark Pro',
      vars: {
        '--bg': '#21252b',
        '--surface': '#282c34',
        '--surface-alt': '#23272e',
        '--surface-hover': '#2f343d',
        '--surface-active': '#383e4a',
        '--border': '#3b4048',
        '--border-soft': '#2f343d',
        '--text': '#abb2bf',
        '--text-strong': '#e5c07b',
        '--text-muted': '#8b93a1',
        '--text-subtle': '#676f7d',
        '--accent': '#61afef',
        '--accent-hover': '#79beff',
        '--accent-text': '#1b1f24',
        '--focus-ring': '#3b4454',
        '--dot-code': '#61afef',
        '--dot-output': '#98c379',
        '--error': '#e06c75',
        '--shadow': '0 4px 16px #14171c55',
        '--popup-shadow': '0 14px 36px #12151a80'
      }
    },
    {
      id: 'dracula',
      name: 'Dracula',
      vars: {
        '--bg': '#21222c',
        '--surface': '#282a36',
        '--surface-alt': '#232530',
        '--surface-hover': '#343746',
        '--surface-active': '#44475a',
        '--border': '#44475a',
        '--border-soft': '#363949',
        '--text': '#f8f8f2',
        '--text-strong': '#bd93f9',
        '--text-muted': '#b6b8d6',
        '--text-subtle': '#7e82a3',
        '--accent': '#bd93f9',
        '--accent-hover': '#caa9fa',
        '--accent-text': '#1e1f29',
        '--focus-ring': '#44475a',
        '--dot-code': '#ff79c6',
        '--dot-output': '#50fa7b',
        '--error': '#ff5555',
        '--shadow': '0 4px 16px #14151b60',
        '--popup-shadow': '0 14px 36px #11121888'
      }
    },
    {
      id: 'monokai',
      name: 'Monokai',
      vars: {
        '--bg': '#1e1f1c',
        '--surface': '#272822',
        '--surface-alt': '#22231e',
        '--surface-hover': '#33342c',
        '--surface-active': '#3e3f36',
        '--border': '#3e3f36',
        '--border-soft': '#32332b',
        '--text': '#f8f8f2',
        '--text-strong': '#fd971f',
        '--text-muted': '#b5b5a8',
        '--text-subtle': '#75715e',
        '--accent': '#a6e22e',
        '--accent-hover': '#b8f242',
        '--accent-text': '#1e1f1c',
        '--focus-ring': '#49483e',
        '--dot-code': '#66d9ef',
        '--dot-output': '#a6e22e',
        '--error': '#f92672',
        '--shadow': '0 4px 16px #11120f66',
        '--popup-shadow': '0 14px 36px #0f100d88'
      }
    },
    {
      id: 'night-owl',
      name: 'Night Owl',
      vars: {
        '--bg': '#01111d',
        '--surface': '#011627',
        '--surface-alt': '#011220',
        '--surface-hover': '#0b253a',
        '--surface-active': '#13334d',
        '--border': '#1d3b53',
        '--border-soft': '#10293d',
        '--text': '#d6deeb',
        '--text-strong': '#82aaff',
        '--text-muted': '#8ea5bd',
        '--text-subtle': '#5f7e97',
        '--accent': '#82aaff',
        '--accent-hover': '#9bbbff',
        '--accent-text': '#011627',
        '--focus-ring': '#1d3b53',
        '--dot-code': '#c792ea',
        '--dot-output': '#22da6e',
        '--error': '#ef5350',
        '--shadow': '0 4px 18px #000b1480',
        '--popup-shadow': '0 14px 36px #00081099'
      }
    },
    {
      id: 'github-dark',
      name: 'GitHub Dark',
      vars: {
        '--bg': '#0d1117',
        '--surface': '#161b22',
        '--surface-alt': '#11161d',
        '--surface-hover': '#1f242c',
        '--surface-active': '#262c36',
        '--border': '#30363d',
        '--border-soft': '#21262d',
        '--text': '#e6edf3',
        '--text-strong': '#f0f6fc',
        '--text-muted': '#9198a1',
        '--text-subtle': '#6e7681',
        '--accent': '#2f81f7',
        '--accent-hover': '#4893ff',
        '--accent-text': '#ffffff',
        '--focus-ring': '#1f6feb66',
        '--dot-code': '#79c0ff',
        '--dot-output': '#3fb950',
        '--error': '#f85149',
        '--shadow': '0 4px 16px #01040966',
        '--popup-shadow': '0 14px 36px #01040999'
      }
    },
    {
      id: 'tokyo-night',
      name: 'Tokyo Night',
      vars: {
        '--bg': '#16161e',
        '--surface': '#1a1b26',
        '--surface-alt': '#171822',
        '--surface-hover': '#24283b',
        '--surface-active': '#292e42',
        '--border': '#292e42',
        '--border-soft': '#222436',
        '--text': '#c0caf5',
        '--text-strong': '#7aa2f7',
        '--text-muted': '#9aa5ce',
        '--text-subtle': '#565f89',
        '--accent': '#7aa2f7',
        '--accent-hover': '#8fb3ff',
        '--accent-text': '#15161e',
        '--focus-ring': '#33467c',
        '--dot-code': '#bb9af7',
        '--dot-output': '#9ece6a',
        '--error': '#f7768e',
        '--shadow': '0 4px 16px #0e0f1466',
        '--popup-shadow': '0 14px 36px #0b0c1088'
      }
    },
    {
      id: 'catppuccin-mocha',
      name: 'Catppuccin Mocha',
      vars: {
        '--bg': '#11111b',
        '--surface': '#1e1e2e',
        '--surface-alt': '#181825',
        '--surface-hover': '#2a2b3d',
        '--surface-active': '#313244',
        '--border': '#313244',
        '--border-soft': '#262637',
        '--text': '#cdd6f4',
        '--text-strong': '#cba6f7',
        '--text-muted': '#a6adc8',
        '--text-subtle': '#7f849c',
        '--accent': '#cba6f7',
        '--accent-hover': '#d8baf9',
        '--accent-text': '#11111b',
        '--focus-ring': '#45475a',
        '--dot-code': '#89b4fa',
        '--dot-output': '#a6e3a1',
        '--error': '#f38ba8',
        '--shadow': '0 4px 16px #0b0b1266',
        '--popup-shadow': '0 14px 36px #09090f88'
      }
    },
    {
      id: 'nord',
      name: 'Nord',
      vars: {
        '--bg': '#242933',
        '--surface': '#2e3440',
        '--surface-alt': '#292e39',
        '--surface-hover': '#3b4252',
        '--surface-active': '#434c5e',
        '--border': '#434c5e',
        '--border-soft': '#383e4d',
        '--text': '#eceff4',
        '--text-strong': '#88c0d0',
        '--text-muted': '#b8c2d1',
        '--text-subtle': '#7b88a1',
        '--accent': '#88c0d0',
        '--accent-hover': '#9fd0de',
        '--accent-text': '#242933',
        '--focus-ring': '#4c566a',
        '--dot-code': '#81a1c1',
        '--dot-output': '#a3be8c',
        '--error': '#bf616a',
        '--shadow': '0 4px 16px #181c2366',
        '--popup-shadow': '0 14px 36px #14171d88'
      }
    },
    {
      id: 'solarized-dark',
      name: 'Solarized Dark',
      vars: {
        '--bg': '#00212b',
        '--surface': '#002b36',
        '--surface-alt': '#002530',
        '--surface-hover': '#073642',
        '--surface-active': '#0e4352',
        '--border': '#194a57',
        '--border-soft': '#0a3a47',
        '--text': '#93a1a1',
        '--text-strong': '#eee8d5',
        '--text-muted': '#839496',
        '--text-subtle': '#586e75',
        '--accent': '#268bd2',
        '--accent-hover': '#3b9ee3',
        '--accent-text': '#fdf6e3',
        '--focus-ring': '#194a57',
        '--dot-code': '#2aa198',
        '--dot-output': '#859900',
        '--error': '#dc322f',
        '--shadow': '0 4px 16px #00141b66',
        '--popup-shadow': '0 14px 36px #00101688'
      }
    }
  ];

  const DARK_THEMES = THEMES.filter((t) => t.id !== 'light');
  const LIGHT_THEMES = THEMES.filter((t) => t.id === 'light');

  function getSavedThemeId() {
    try {
      return localStorage.getItem(STORAGE_KEY) || 'dracula';
    } catch (_) {
      return 'dracula';
    }
  }

  function saveThemeId(id) {
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch (_) {}
  }

  function applyTheme(themeId) {
    const theme = THEMES.find((t) => t.id === themeId) || THEMES.find((t) => t.id === 'dracula');
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([prop, value]) => {
      root.style.setProperty(prop, value);
    });
    root.dataset.theme = theme.id;
    root.style.colorScheme = theme.id === 'light' ? 'light' : 'dark';
    saveThemeId(theme.id);
    return theme;
  }

  function buildUI() {
    const launcher = document.createElement('div');
    launcher.className = 'theme-picker';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-fab';
    button.setAttribute('aria-haspopup', 'listbox');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Choose theme');

    const popover = document.createElement('div');
    popover.className = 'theme-popover';
    popover.hidden = true;

    const searchWrap = document.createElement('div');
    searchWrap.className = 'theme-search-wrap';

    const search = document.createElement('input');
    search.type = 'search';
    search.className = 'theme-search';
    search.placeholder = 'Search themes...';
    search.setAttribute('aria-label', 'Search themes');
    searchWrap.appendChild(search);

    const list = document.createElement('div');
    list.className = 'theme-list';
    list.setAttribute('role', 'listbox');

    popover.append(searchWrap, list);
    launcher.append(popover, button);
    document.body.appendChild(launcher);

    let activeId = THEMES.some((theme) => theme.id === getSavedThemeId()) ? getSavedThemeId() : 'dracula';

    function syncButtonLabel() {
      const current = THEMES.find((t) => t.id === activeId) || THEMES[0];
      button.textContent = current.name;
      button.title = 'Theme: ' + current.name;
    }

    function renderList(filter = '') {
      const q = filter.trim().toLowerCase();
      list.replaceChildren();

      const groups = [
        { label: 'Dark themes', items: DARK_THEMES },
        { label: 'Light themes', items: LIGHT_THEMES }
      ];

      let renderedCount = 0;

      groups.forEach((group) => {
        const matches = group.items.filter((t) => t.name.toLowerCase().includes(q));
        if (!matches.length) return;

        const heading = document.createElement('div');
        heading.className = 'theme-group-label';
        heading.textContent = group.label;
        list.appendChild(heading);

        matches.forEach((theme) => {
          renderedCount += 1;
          const option = document.createElement('button');
          option.type = 'button';
          option.className = 'theme-option';
          option.setAttribute('role', 'option');
          const selected = theme.id === activeId;
          option.setAttribute('aria-selected', String(selected));
          if (selected) option.classList.add('is-selected');

          const radio = document.createElement('span');
          radio.className = 'theme-radio';
          radio.setAttribute('aria-hidden', 'true');

          const swatch = document.createElement('span');
          swatch.className = 'theme-swatch';
          swatch.style.background = theme.vars['--surface'];
          swatch.style.borderColor = theme.vars['--accent'];

          const label = document.createElement('span');
          label.className = 'theme-option-name';
          label.textContent = theme.name;

          const check = document.createElement('span');
          check.className = 'theme-check';
          check.setAttribute('aria-hidden', 'true');
          check.textContent = selected ? '✓' : '';

          option.append(radio, swatch, label, check);
          option.addEventListener('click', () => {
            activeId = theme.id;
            applyTheme(activeId);
            syncButtonLabel();
            renderList(search.value);
            closePopover();
          });
          list.appendChild(option);
        });
      });

      if (!renderedCount) {
        const empty = document.createElement('div');
        empty.className = 'theme-empty';
        empty.textContent = 'No matching themes.';
        list.appendChild(empty);
      }
    }

    function openPopover() {
      popover.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      renderList(search.value);
      search.focus();
    }

    function closePopover() {
      popover.hidden = true;
      search.value = '';
      button.setAttribute('aria-expanded', 'false');
    }

    button.addEventListener('click', (e) => {
      e.stopPropagation();
      if (popover.hidden) openPopover();
      else closePopover();
    });

    search.addEventListener('input', () => renderList(search.value));

    document.addEventListener('click', (e) => {
      if (!popover.hidden && !launcher.contains(e.target)) closePopover();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !popover.hidden) {
        closePopover();
        button.focus();
      }
    });

    applyTheme(activeId);
    syncButtonLabel();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildUI);
  } else {
    buildUI();
  }
})();