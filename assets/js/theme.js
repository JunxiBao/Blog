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

// Register in the head, before the browser prepares the first frame of a navigation.
(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const local = location.protocol === 'file:';
  const sections = ['index.html', 'home.html', 'passage.html', 'apps.html'];

  function section(path) {
    if (path.includes('/pages/album/')) return 5;
    if (path.includes('/pages/articles/')) return 4;
    return Math.max(0, sections.indexOf(path.split('/').pop()));
  }

  function direction() {
    const activation = window.navigation?.activation;
    if (activation?.navigationType === 'traverse' && activation.from && activation.entry) {
      return activation.from.index > activation.entry.index ? 'back' : 'forward';
    }
    if (local && new URLSearchParams(location.search).get('turn') === 'back') return 'back';
    const from = activation?.from?.url || document.referrer;
    const previous = from ? new URL(from).pathname : '';
    const next = document.querySelector('.article-turns [rel="next"]');
    if (previous === next?.pathname) return 'back';
    return section(previous) > section(location.pathname) ? 'back' : 'forward';
  }

  // file: navigation often strips the referrer. Keep this hint off public URLs.
  if (local) document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || !link || link.target || link.hasAttribute('download')) return;
    const url = new URL(link.href);
    if (url.protocol !== 'file:' || url.pathname === location.pathname ||
        !url.pathname.endsWith('.html')) return;
    if (link.matches('[rel="prev"], .back-button, .album-return') ||
        section(url.pathname) < section(location.pathname)) {
      url.searchParams.set('turn', 'back');
      link.href = url;
    }
  });

  function clearTurn() {
    delete root.dataset.turn;
    delete root.dataset.arrival;
  }
  window.addEventListener('pagehide', clearTurn);
  window.addEventListener('pagereveal', event => {
    const transition = event.viewTransition;
    if (!transition) return;
    clearTurn();
    if (reduced.matches) {
      transition.skipTransition();
      return;
    }
    root.dataset.turn = direction();
    transition.finished.then(clearTurn, clearTurn);
  });

  // When snapshots aren't available, bend the incoming document only.
  if (local || !('onpagereveal' in window) || !('CSSViewTransitionRule' in window)) {
    document.addEventListener('DOMContentLoaded', () => {
      const nav = performance.getEntriesByType?.('navigation')[0];
      if (root.dataset.turn || reduced.matches || nav?.type === 'reload' || location.hash) return;
      const back = direction() === 'back';
      if (!back && !document.referrer && section(location.pathname) === 0) return;
      root.dataset.arrival = back ? 'back' : 'forward';
      setTimeout(() => delete root.dataset.arrival, 390);
    }, { once: true });
  }
})();

function _themeUpdateURL(theme) {
  if (location.protocol === 'file:') return;
  try {
    var url = new URL(window.location.href);
    url.searchParams.set('theme', theme);
    history.replaceState(null, '', url.toString());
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

// Global progressive image loading:
// Phase 1 (DOMContentLoaded): scan <img data-src> → set src to lowres (blur)
// Phase 2 (after langready): IntersectionObserver → swap to full-res on demand
(function () {
  var PREPARED_ATTR = 'data-progressive-prepared';
  var FULL_ATTR = 'data-fullres-src';
  var OPT_OUT_ATTR = 'data-progressive-off';
  // 1×1 transparent GIF as placeholder when no lowres exists
  var PLACEHOLDER = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

  function detectAssetPrefix() {
    var scripts = document.getElementsByTagName('script');
    for (var i = scripts.length - 1; i >= 0; i--) {
      var src = scripts[i].getAttribute('src');
      if (!src || !/assets\/js\/theme\.js(\?|#|$)/.test(src)) continue;
      var parsed = normalizeURL(src);
      if (!parsed) continue;
      return parsed.pathname.replace(/assets\/js\/theme\.js$/, 'assets/');
    }
    return '/assets/';
  }

  var ASSET_PREFIX = detectAssetPrefix();
  var BASE = ASSET_PREFIX + 'images/';
  var LOWRES_BASE = BASE + '.lowres/';

  function injectStyles() {
    if (document.getElementById('progressive-image-style')) return;
    var style = document.createElement('style');
    style.id = 'progressive-image-style';
    style.textContent = [
      '.progressive-image{transition:filter .4s ease, opacity .4s ease;}',
      '.progressive-image.is-lowres{filter:blur(12px);opacity:.88;transform:scale(1.02);}',
      '.progressive-image.is-fullres{filter:none;opacity:1;transform:scale(1);}',
      'img[data-src]:not([src]){min-height:60px;background:var(--bg-tertiary,#1e1e21);}',
    ].join('\n');
    document.head.appendChild(style);
  }

  function normalizeURL(url) {
    try {
      return new URL(url, window.location.href);
    } catch (e) {
      return null;
    }
  }

  function toLowresURL(fullURL) {
    var parsed = normalizeURL(fullURL);
    if (!parsed || parsed.pathname.indexOf(BASE) !== 0) return null;
    // Skip if already a lowres URL
    if (parsed.pathname.indexOf(LOWRES_BASE) === 0) return null;
    parsed.pathname = LOWRES_BASE + parsed.pathname.slice(BASE.length);
    return parsed.toString();
  }

  function markLow(img) {
    img.classList.add('progressive-image', 'is-lowres');
    img.classList.remove('is-fullres');
  }

  function markFull(img) {
    img.classList.add('progressive-image', 'is-fullres');
    img.classList.remove('is-lowres');
  }

  // ─── Phase 1: Prepare images (lowres or placeholder) ────────────────────────
  // Handles both new data-src images and legacy src images
  var preparedImages = [];

  function prepareImage(img) {
    if (!img) return;
    if (img.getAttribute(PREPARED_ATTR) === '1') return;
    if (img.getAttribute(OPT_OUT_ATTR) === '1') return;

    // Determine the full-res URL from data-src or src
    var dataSrc = img.getAttribute('data-src');
    var rawSrc = img.getAttribute('src');
    var fullURL = null;

    if (dataSrc) {
      // New pattern: <img data-src="...">
      fullURL = normalizeURL(dataSrc);
    } else if (rawSrc && !/^(data:|blob:)/i.test(rawSrc)) {
      // Legacy pattern: <img src="..."> (backward compatible)
      var parsed = normalizeURL(rawSrc);
      if (parsed && parsed.origin === window.location.origin && parsed.pathname.indexOf(BASE) === 0 && parsed.pathname.indexOf(LOWRES_BASE) !== 0) {
        fullURL = parsed;
      }
    }

    if (!fullURL) return;

    // Skip SVGs or tiny icons from progressive loading to speed up UI rendering
    var fullPath = fullURL.pathname;
    if (/\.svg$/i.test(fullPath) || fullPath.indexOf('/icons/') !== -1) {
      img.setAttribute(PREPARED_ATTR, '1');
      if (dataSrc && !img.getAttribute('src')) {
        img.src = dataSrc;
      }
      return;
    }

    var lowURL = toLowresURL(fullURL.toString());

    img.setAttribute(PREPARED_ATTR, '1');
    img.setAttribute(FULL_ATTR, fullURL.toString());
    img.decoding = 'async';

    if (lowURL) {
      // Set src to lowres — browser downloads tiny image
      markLow(img);

      var onLowError = function () {
        img.removeEventListener('error', onLowError);
        // Lowres missing — use placeholder, will load full-res in Phase 2
        img.src = PLACEHOLDER;
      };
      img.addEventListener('error', onLowError);
      img.src = lowURL;
    } else {
      // No lowres available — use placeholder
      img.src = PLACEHOLDER;
    }

    preparedImages.push(img);
  }

  function prepareAllInDOM() {
    // Handle new data-src images
    var dataSrcImgs = document.querySelectorAll('img[data-src]');
    dataSrcImgs.forEach(prepareImage);
    // Handle legacy src images (backward compatible)
    var srcImgs = document.querySelectorAll('img[src]');
    srcImgs.forEach(prepareImage);
  }

  // ─── Phase 2: On-demand full-res loading via IntersectionObserver ───────────
  function swapToFull(img) {
    if (!img || !img.isConnected) return;
    var fullURL = img.getAttribute(FULL_ATTR);
    if (!fullURL) return;

    var preload = new Image();
    preload.decoding = 'async';
    const illustration = fullURL.includes('/images/illustrations/');
    preload.src = illustration && img.clientWidth * devicePixelRatio <= 900
      ? fullURL.replace('/images/', '/images/.mid/') : fullURL;

    var commit = function () {
      if (!img.isConnected) return;
      img.src = preload.naturalWidth ? preload.src : fullURL;
      markFull(img);
    };

    if (typeof preload.decode === 'function') {
      preload.decode().then(commit).catch(function () {
        if (preload.complete) commit();
        else {
          preload.onload = commit;
          preload.onerror = commit;
        }
      });
      return;
    }

    if (preload.complete) commit();
    else {
      preload.onload = commit;
      preload.onerror = commit;
    }
  }

  function startIntersectionLoading() {
    if (!preparedImages.length) return;

    // Use IntersectionObserver for on-demand loading
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            swapToFull(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, {
        // Start loading when image is within 200px of viewport
        rootMargin: '200px 0px'
      });

      preparedImages.forEach(function (img) {
        observer.observe(img);
      });
    } else {
      // Fallback: load all images sequentially
      preparedImages.forEach(swapToFull);
    }
  }

  function startLoadingAfterLang() {
    // Keep image decoding out of the first rendered frame and any active page turn.
    requestAnimationFrame(function () {
      const state = document.documentElement.dataset;
      if (state.turn || state.arrival) setTimeout(startIntersectionLoading, state.turn ? 450 : 370);
      else if (window.requestIdleCallback) requestIdleCallback(startIntersectionLoading, { timeout: 150 });
      else setTimeout(startIntersectionLoading, 0);
    });
  }

  // ─── Bootstrap ──────────────────────────────────────────────────────────────
  injectStyles();

  // Phase 1: prepare images as soon as DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', prepareAllInDOM, { once: true });
  } else {
    prepareAllInDOM();
  }

  // Phase 2: wait for translations, then start on-demand loading
  if (window.__langReady) {
    // Translations already done (e.g., script loaded late)
    startLoadingAfterLang();
  } else {
    // Wait for langready event
    window.addEventListener('langready', startLoadingAfterLang, { once: true });
    // Safety net: if langready never fires (e.g., lang.js missing), start after 800ms
    setTimeout(function () {
      if (!window.__langReady) startLoadingAfterLang();
    }, 800);
  }
})();
