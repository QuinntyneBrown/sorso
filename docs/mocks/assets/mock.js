/* mock.js — tiny runtime for HTML mocks. No framework, no build step.
   - theme: ?theme=light|dark, localStorage, the mock bar toggle, or the `t` key
   - chrome: ?chrome=0 hides the mock bar and notes (used for screenshots)
   - data-state links: elements with [data-set-state] swap data-state on a target
   Everything degrades gracefully when JavaScript is off. */
(function () {
  var root = document.documentElement;
  var params = new URLSearchParams(location.search);

  function readStored(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* private mode */ } }

  function currentTheme() {
    if (root.dataset.theme === 'dark' || root.dataset.theme === 'light') return root.dataset.theme;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function applyTheme(theme, persist) {
    root.dataset.theme = theme;
    if (persist) store('mock-theme', theme);
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      button.textContent = theme === 'dark' ? '☀ Light' : '☾ Dark';
      button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    });
  }

  var requested = params.get('theme');
  if (requested === 'light' || requested === 'dark') applyTheme(requested, false);
  else if (readStored('mock-theme')) applyTheme(readStored('mock-theme'), false);
  else applyTheme(currentTheme(), false);

  if (params.get('chrome') === '0') root.dataset.chrome = 'off';

  document.addEventListener('click', function (event) {
    var toggle = event.target.closest('[data-theme-toggle]');
    if (toggle) { applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true); return; }
    var chrome = event.target.closest('[data-chrome-toggle]');
    if (chrome) { root.dataset.chrome = root.dataset.chrome === 'off' ? 'on' : 'off'; return; }
    var setter = event.target.closest('[data-set-state]');
    if (setter) {
      var target = document.querySelector(setter.getAttribute('data-target') || 'body');
      if (target) target.dataset.state = setter.getAttribute('data-set-state');
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.target.matches('input, textarea, select, [contenteditable]')) return;
    if (event.key === 't' && !event.metaKey && !event.ctrlKey && !event.altKey) applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    if (event.key === 'Escape') {
      var open = document.querySelector('[data-dismiss-on-escape]');
      if (open) open.hidden = true;
    }
  });

  // Carry the current theme across sibling-state links so a review stays consistent.
  document.querySelectorAll('.mock-bar a[href]').forEach(function (link) {
    link.addEventListener('click', function () {
      try {
        var url = new URL(link.href);
        url.searchParams.set('theme', currentTheme());
        if (root.dataset.chrome === 'off') url.searchParams.set('chrome', '0');
        link.href = url.toString();
      } catch (e) { /* relative file URLs in some viewers */ }
    });
  });
})();

/* What the sorso mocks add: controls lead to the mock of what they do, so the set can be clicked through.
   - data-mock-href on a button, a radio or an option opens that mock
   - data-disclose="<open class>" folds the element named by aria-controls
   - data-dismiss="<selector>" removes the notice or toast around it
   - a dialog takes the focus, keeps it, and Escape goes back to the page */
(function () {
  const root = document.documentElement;
  const go = (href) => {
    const url = new URL(href, location.href);
    if (root.dataset.theme) url.searchParams.set('theme', root.dataset.theme);
    if (root.dataset.chrome === 'off') url.searchParams.set('chrome', '0');
    location.href = url.href;
  };
  const themeName = () => {
    const button = document.querySelector('[data-app-theme]');
    if (button) button.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Use the light theme' : 'Use the dark theme');
  };
  const dialog = document.querySelector('[role="dialog"]');

  document.addEventListener('click', (event) => {
    const el = event.target.closest('[data-mock-href], [data-disclose], [data-dismiss], [data-app-theme], [data-theme-toggle], a[href]');
    if (!el) { if (event.target.matches('[data-dialog]')) dialog.querySelector('[data-dialog-close]').click(); return; }
    if (el.matches('[data-app-theme]')) document.querySelector('[data-theme-toggle]').click();
    if (el.matches('[data-app-theme], [data-theme-toggle]')) { themeName(); return; }
    if (el.dataset.disclose) {
      const open = el.getAttribute('aria-expanded') !== 'true';
      const part = document.getElementById(el.getAttribute('aria-controls'));
      const holder = part.parentElement;
      el.setAttribute('aria-expanded', String(open));
      holder.classList.toggle(el.dataset.disclose, open);
      if (part.classList.contains('offer-row__more')) part.hidden = !open;
      return;
    }
    if (el.dataset.dismiss) { el.closest(el.dataset.dismiss).remove(); const main = document.getElementById('main'); main.focus(); return; }
    if (el.matches('button[data-mock-href], [role="button"][data-mock-href]')) { event.preventDefault(); go(el.dataset.mockHref); return; }
    // Keep the theme from one mock to the next.
    if (el.matches('a[href*=".html"]:not([href^="http"])') && !event.metaKey && !event.ctrlKey && !event.shiftKey) { event.preventDefault(); go(el.getAttribute('href')); }
  });

  document.addEventListener('change', (event) => {
    const el = event.target;
    const to = el.matches('select') ? el.selectedOptions[0].dataset.mockHref : el.dataset.mockHref;
    if (to) go(to);
  });
  document.addEventListener('submit', (event) => event.preventDefault());

  document.addEventListener('keydown', (event) => {
    if (event.target.matches('[role="button"][data-mock-href]') && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); go(event.target.dataset.mockHref); }
    if (!dialog) return;
    if (event.key === 'Escape') dialog.querySelector('[data-dialog-close]').click();
    if (event.key === 'Tab') {
      const stops = [...dialog.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled), select, textarea')].filter((el) => el.offsetParent);
      const first = stops[0], last = stops[stops.length - 1];
      const inside = dialog.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || !inside)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !inside)) { event.preventDefault(); first.focus(); }
    }
  });

  if (dialog) {
    const text = dialog.querySelector('[data-select]');
    if (text) { text.focus(); text.select(); } else dialog.querySelector('h2').focus();
  }
  // A conversation opens on its last question, as it does in the product.
  const turns = document.querySelectorAll('.turn');
  if (turns.length > 1) window.addEventListener('load', () => turns[turns.length - 1].scrollIntoView());
  const header = document.querySelector('[data-header]');
  const ground = () => header && header.classList.toggle('header--stuck', window.scrollY > 24);
  document.addEventListener('scroll', ground, { passive: true });
  ground();
  themeName();
})();
