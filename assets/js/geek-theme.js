// Shared journal navigation, scroll elevation, and ambient atmosphere.
(function () {
  const nav = document.querySelector('.nav-container');
  if (nav) {
    nav.innerHTML = `
      <div class="nav-content">
        <a class="nav-brand" href="../index.html"><i data-lucide="feather" aria-hidden="true"></i>Junxi Bao</a>
        <button type="button" class="journal-tool mobile-menu-toggle" aria-controls="navMenu"
          data-i18n-aria-label="nav.menu" aria-expanded="false"><i data-lucide="menu"></i></button>
        <ul class="nav-menu" id="navMenu">
          <li><a href="home.html" data-i18n="nav.about">About</a></li>
          <li><a href="passage.html" data-i18n="nav.articles">Articles</a></li>
          <li><a href="apps.html" data-i18n="nav.apps">Apps</a></li>
          <li><a href="https://github.com/junxibao" target="_blank" rel="noopener"><i data-lucide="github"></i>GitHub</a></li>
          <li><a href="mailto:mail@junxibao.com"><i data-lucide="mail"></i><span data-i18n="nav.email">Email</span></a></li>
        </ul>
      </div>`;
    const active = nav.querySelector('a[href="' + nav.dataset.current + '.html"]');
    if (active) {
      active.classList.add('active');
      active.setAttribute('aria-current', 'page');
    }

    const toggle = nav.querySelector('.mobile-menu-toggle');
    const menu = nav.querySelector('.nav-menu');
    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('open', open);
    }
    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
    document.addEventListener('click', event => {
      if (!toggle.contains(event.target)) setOpen(false);
    });
    document.addEventListener('focusin', event => {
      if (!nav.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.classList.contains('open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Elevate sticky nav gently on scroll
    let navScrolled = null;
    function syncNavScroll() {
      const scrolled = (window.scrollY || window.pageYOffset) > 12;
      if (scrolled !== navScrolled) {
        navScrolled = scrolled;
        nav.classList.toggle('is-scrolled', scrolled);
      }
    }
    window.addEventListener('scroll', syncNavScroll, { passive: true });
    syncNavScroll();
  }

  const host = document.querySelector('.nav-content, .postcard-controls, .reading-toolbar');
  if (host) {
    host.insertAdjacentHTML('beforeend', `
      <div class="journal-controls">
        <button type="button" class="journal-tool lang-toggle"></button>
        <button type="button" class="journal-tool theme-toggle"></button>
      </div>`);
    const language = host.querySelector('.lang-toggle');
    const theme = host.querySelector('.theme-toggle');
    function syncControls() {
      const zh = LangManager.get() === 'zh';
      const dark = ThemeManager.getEffective() === 'dark';
      language.textContent = zh ? 'EN' : '中';
      language.title = zh ? 'English' : '中文';
      language.setAttribute('aria-label', language.title);
      theme.title = LangManager.translate(dark ? 'theme.light' : 'theme.dark');
      theme.setAttribute('aria-label', theme.title);
      theme.innerHTML = dark ? '<i data-lucide="sun"></i>' : '<i data-lucide="moon"></i>';
      window.lucide?.createIcons();
    }
    language.addEventListener('click', () => {
      LangManager.cycle();
      const target = document.querySelector('main');
      if (target && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        target.classList.remove('lang-transitioning');
        void target.offsetWidth;
        target.classList.add('lang-transitioning');
      }
    });
    theme.addEventListener('click', () => {
      const box = theme.getBoundingClientRect();
      ThemeManager.cycle(box.left + box.width / 2, box.top + box.height / 2);
    });
    window.addEventListener('langchange', syncControls);
    window.addEventListener('themechange', syncControls);
    syncControls();
  }

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function setupAmbientMotes() {
    document.querySelector('.ambient-motes')?.remove();
    if (motion.matches) return;
    const layer = document.createElement('div');
    layer.className = 'ambient-motes';
    layer.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 22; i++) {
      const mote = document.createElement('i');
      const size = 2.5 + Math.random() * 4.5;
      if (i % 3 === 0) mote.className = 'mote-cool';
      mote.style.width = size.toFixed(1) + 'px';
      mote.style.height = size.toFixed(1) + 'px';
      if (size > 5) mote.style.filter = 'blur(1px)';
      mote.style.left = (Math.random() * 100).toFixed(2) + '%';
      mote.style.top = (Math.random() * 100).toFixed(2) + '%';
      mote.style.opacity = (.06 + Math.random() * .13).toFixed(3);
      mote.style.animationDelay = (-Math.random() * 32).toFixed(1) + 's';
      mote.style.animationDuration = (16 + Math.random() * 18).toFixed(1) + 's';
      layer.append(mote);
    }
    document.body.append(layer);
  }
  setupAmbientMotes();
  motion.addEventListener('change', setupAmbientMotes);

  // Smooth internal page transition fallback (when cross-document View Transitions aren't supported)
  window.addEventListener('pageshow', () => {
    document.documentElement.classList.remove('page-leaving');
  });

  const supportsCrossDocVT = 'CSS' in window && CSS.supports && CSS.supports('selector(::view-transition-new(root))') && 'onpageswap' in window;
  if (!supportsCrossDocVT) {
    document.addEventListener('click', event => {
      if (motion.matches || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest('a[href]');
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
      const href = link.getAttribute('href');
      if (!href || /^(#|mailto:|tel:|javascript:)/.test(href)) return;
      let dest;
      try { dest = new URL(link.href, location.href); } catch { return; }
      if (dest.origin !== location.origin || (dest.pathname === location.pathname && dest.search === location.search && dest.hash)) return;
      event.preventDefault();
      document.documentElement.classList.add('page-leaving');
      setTimeout(() => { location.href = dest.href; }, 170);
    });
  }
})();
