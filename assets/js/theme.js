// Resolve the system preference before the first paint. Only explicit choices travel in links.
const themePreference = matchMedia('(prefers-color-scheme: dark)');
const urlTheme = new URLSearchParams(location.search).get('theme');
let selectedTheme = ['dark', 'light'].includes(urlTheme) ? urlTheme : null;

function applyTheme() {
  const theme = selectedTheme || (themePreference.matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
}
applyTheme();
themePreference.addEventListener('change', () => {
  if (!selectedTheme) applyTheme();
});

function _themeUpdateURL(theme) {
  if (location.protocol === 'file:') return;
  try {
    var url = new URL(window.location.href);
    url.searchParams.set('theme', theme);
    history.replaceState(history.state, '', url.toString());
  } catch (e) {}
}

// Water-wave reveal animation when switching themes
function _themeRipple(x, y, applyChange) {
  var maxR = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return applyChange();
  if (document.startViewTransition) {
    document.documentElement.classList.add('theme-transitioning');
    var tr = document.startViewTransition(applyChange);
    tr.ready.then(function () {
      document.documentElement.animate(
        {
          clipPath: [
            'circle(0px at ' + x + 'px ' + y + 'px)',
            'circle(' + maxR + 'px at ' + x + 'px ' + y + 'px)'
          ]
        },
        { duration: 500, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(function () {});
    tr.finished.finally(function () {
      document.documentElement.classList.remove('theme-transitioning');
    });
  } else {
    // Fallback: apply theme first, then show expanding overlay
    applyChange();
    var bg = getComputedStyle(document.documentElement).getPropertyValue('--bg-primary').trim()
      || (document.documentElement.getAttribute('data-theme') === 'dark' ? '#151b24' : '#faf8f4');
    var ov = document.createElement('div');
    ov.style.cssText = [
      'position:fixed', 'inset:0', 'z-index:99999', 'pointer-events:none',
      'background:' + bg,
      'clip-path:circle(0px at ' + x + 'px ' + y + 'px)',
      'opacity:.4', 'transition:clip-path .5s ease-in-out,opacity .5s ease-in-out'
    ].join(';');
    document.body.appendChild(ov);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        ov.style.opacity = 0;
        ov.style.clipPath = 'circle(' + maxR + 'px at ' + x + 'px ' + y + 'px)';
      });
    });
    setTimeout(function () { ov.remove(); }, 650);
    ov.addEventListener('transitionend', function () { ov.remove(); }, { once: true });
  }
}

window.ThemeManager = {
  get: () => selectedTheme,
  getEffective: () => document.documentElement.dataset.theme,
  set(theme, x, y) {
    if (theme !== 'light' && theme !== 'dark') return;
    const change = () => {
      selectedTheme = theme;
      _themeUpdateURL(theme);
      applyTheme();
    };
    if (typeof x === 'number' && typeof y === 'number') _themeRipple(x, y, change);
    else change();
  },
  cycle(x, y) {
    this.set(this.getEffective() === 'dark' ? 'light' : 'dark', x, y);
  }
};
