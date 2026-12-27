(() => {
  const article = document.querySelector('.article-card');
  if (!article) return;

  const toolbar = document.querySelector('.reading-toolbar');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // Archive order, including only local articles. Titles come from the same dictionary as the archive.
  const articles = [
    ['College_Applications.html', 'college-apps'],
    ['AI_Agent_Apps.html', 'ai_agent_apps'],
    ['AP_Exams.html', 'ap-exams'],
    ['VPN_Node_and_Dark_Web.html', 'vpn-darkweb'],
    ['Obsidian_Best_Note_Taking_Tool.html', 'obsidian'],
    ['CTB_National_Championship.html', 'ctb'],
    ['Tangem_Cold_Wallet_Unboxing.html', 'tangem'],
    ['From_500_RMB_Liquidation_to_Web3.html', 'web3'],
    ['App_Making_4.html', 'app4'],
    ['TOEFL_Learning.html', 'toefl'],
    ['App_Making_3.html', 'app3'],
    ['2025_Youth_Challenge_competition.html', 'youth'],
    ['email_management.html', 'email'],
    ['calendar.html', 'calendar'],
    ['App_Making_2.html', 'app2'],
    ['App_Making.html', 'app1'],
    ['Cloudflare.html', 'cloudflare'],
    ['intelligent_home.html', 'smarthome'],
    ['The_Complex_Path_of_Findin_a_Suitable_Editor.html', 'editor'],
    ['My_Web_My_rules.html', 'mywebsite'],
    ['home_networking_router.html', 'router'],
  ];

  // Single rAF-throttled scroll pipeline shared across toolbar, progress ring, and TOC
  const scrollCallbacks = [];
  let toolbarTitleBtn = null;
  let toastEl = null;
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'reading-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      toastEl.innerHTML = '<i data-lucide="check" aria-hidden="true"></i><span></span>';
      document.body.append(toastEl);
      window.lucide?.createIcons();
    }
    toastEl.querySelector('span').textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1800);
  }

  function flashHeading(el) {
    if (!el || reducedMotion.matches) return;
    el.classList.remove('heading-flash');
    void el.offsetWidth;
    el.classList.add('heading-flash');
    el.addEventListener('animationend', () => el.classList.remove('heading-flash'), { once: true });
  }

  function getActiveTitleText() {
    const language = window.LangManager?.get() || 'en';
    const el = article.querySelector('.lang-' + language + ' .article-title')
      || article.querySelector('.article-title');
    return el ? el.textContent.trim() : document.title;
  }

  function initScrollTracker() {
    let pending = false;
    let cachedToolbarHeight = toolbar ? toolbar.offsetHeight + 12 : 0;
    let lastScrolled = null;
    let lastShowTitle = null;

    function measure() {
      cachedToolbarHeight = toolbar ? toolbar.offsetHeight + 12 : 0;
    }

    function update() {
      pending = false;
      const scrollY = window.scrollY || window.pageYOffset;

      if (toolbar) {
        const isScrolled = scrollY > 16;
        if (isScrolled !== lastScrolled) {
          lastScrolled = isScrolled;
          toolbar.classList.toggle('is-scrolled', isScrolled);
        }
        const showTitle = scrollY > 170;
        if (showTitle !== lastShowTitle) {
          lastShowTitle = showTitle;
          toolbar.classList.toggle('show-title', showTitle);
        }
      }

      const bounds = article.getBoundingClientRect();
      const distance = bounds.height - (window.innerHeight - cachedToolbarHeight);
      const raw = distance <= 0 ? (scrollY > 0 ? 1 : 0) : (cachedToolbarHeight - bounds.top) / distance;
      const fraction = Math.max(0, Math.min(1, raw));

      for (const cb of scrollCallbacks) cb(fraction, scrollY);
    }

    function schedule() {
      if (!pending) {
        pending = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', () => { measure(); schedule(); }, { passive: true });
    window.addEventListener('langchange', () => { measure(); schedule(); });
    if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(article);
    update();
  }

  function initPageTurns() {
    const index = articles.findIndex(([file]) => location.pathname.endsWith('/' + file));
    if (index < 0) return;

    const turns = document.createElement('nav');
    turns.className = 'article-turns';
    turns.dataset.i18nAriaLabel = 'reading.sequence';
    for (const [rel, offset, icon] of [['prev', -1, 'arrow-left'], ['next', 1, 'arrow-right']]) {
      const entry = articles[index + offset];
      if (!entry) continue;
      const [file, key] = entry;
      const link = document.createElement('a');
      link.rel = rel;
      link.href = './' + file;
      link.innerHTML = `
        <span class="turn-label"><i data-lucide="${icon}" aria-hidden="true"></i>
          <span data-i18n="reading.${rel}"></span>
        </span>
        <span class="turn-title" data-i18n="article.${key}.title"></span>`;
      turns.append(link);
    }
    article.after(turns);

    if (toolbar) {
      const number = String(index + 1).padStart(2, '0');
      toolbar.insertAdjacentHTML('beforeend', `
        <div class="toolbar-center">
          <span class="folio" aria-hidden="true">${number} / ${articles.length}</span>
          <button type="button" class="toolbar-title-btn" title="Back to top"></button>
        </div>
        <span class="reading-progress" aria-hidden="true"></span>`);

      toolbarTitleBtn = toolbar.querySelector('.toolbar-title-btn');
      toolbarTitleBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      });

      const bar = toolbar.querySelector('.reading-progress');
      let lastScale = -1;
      scrollCallbacks.push(fraction => {
        const rounded = Math.round(fraction * 1000) / 1000;
        if (rounded !== lastScale) {
          lastScale = rounded;
          bar.style.transform = 'scaleX(' + rounded + ')';
        }
      });
    }
  }

  function initReadingTime() {
    for (const lang of ['en', 'zh']) {
      const section = article.querySelector('.lang-' + lang);
      if (!section) continue;
      const dateEl = section.querySelector('p.article-date');
      const contentEl = section.querySelector('.article-content');
      if (!dateEl || !contentEl) continue;

      // Exclude TOC markup when estimating actual reading duration
      const clone = contentEl.cloneNode(true);
      clone.querySelectorAll('.toc').forEach(toc => {
        if (toc.previousElementSibling?.matches('h2')) toc.previousElementSibling.remove();
        toc.remove();
      });

      const text = clone.textContent.trim();
      let mins = 1;
      if (lang === 'zh') {
        const chars = text.replace(/\s+/g, '').length;
        mins = Math.max(1, Math.round(chars / 380));
      } else {
        const words = text.split(/\s+/).filter(Boolean).length;
        mins = Math.max(1, Math.round(words / 220));
      }

      const label = lang === 'zh' ? `约 ${mins} 分钟阅读` : `${mins} min read`;
      dateEl.insertAdjacentHTML(
        'beforeend',
        `<span class="reading-meta-sep" aria-hidden="true">·</span>
         <span class="reading-time-badge"><i data-lucide="clock" aria-hidden="true"></i>${label}</span>`
      );
    }
  }

  function initInlineCodeHints() {
    article.querySelectorAll('.article-content :not(pre) > code').forEach(code => {
      if (code.textContent.trim().length <= 18) {
        code.classList.add('code-short');
      }
    });
  }

  function initHeadingAnchors() {
    const headings = article.querySelectorAll('.article-content h2[id], .article-content h3[id]');
    headings.forEach(heading => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'heading-anchor';
      const isZh = Boolean(heading.closest('.lang-zh'));
      btn.title = isZh ? '复制小节链接' : 'Copy section link';
      btn.setAttribute('aria-label', btn.title);
      btn.innerHTML = '<i data-lucide="link-2" aria-hidden="true"></i>';

      let resetTimer = null;
      btn.addEventListener('click', () => {
        const hash = '#' + heading.id;
        if (location.protocol !== 'file:') {
          history.replaceState(history.state, '', hash);
        } else {
          location.hash = hash;
        }
        heading.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
        flashHeading(heading);

        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(location.href).catch(() => {});
        }
        showToast(isZh ? '已复制小节链接' : 'Section link copied');
        btn.classList.add('copied');
        btn.innerHTML = '<i data-lucide="check" aria-hidden="true"></i>';
        window.lucide?.createIcons();
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = '<i data-lucide="link-2" aria-hidden="true"></i>';
          window.lucide?.createIcons();
        }, 1500);
      });

      heading.append(btn);
    });
  }

  function initCodeCopyButtons() {
    const blocks = article.querySelectorAll('.article-content pre');
    blocks.forEach(pre => {
      if (pre.parentElement?.classList.contains('code-block-wrap')) return;
      const wrap = document.createElement('div');
      wrap.className = 'code-block-wrap';
      pre.before(wrap);
      wrap.append(pre);

      const isZh = Boolean(pre.closest('.lang-zh'));
      const copyLabel = isZh ? '复制' : 'Copy';
      const copiedLabel = isZh ? '已复制' : 'Copied';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'code-copy-btn';
      btn.setAttribute('aria-label', copyLabel);
      btn.innerHTML = `<i data-lucide="copy" aria-hidden="true"></i><span>${copyLabel}</span>`;

      let resetTimer = null;
      btn.addEventListener('click', () => {
        const code = pre.querySelector('code')?.textContent ?? pre.textContent;
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(code).catch(() => {});
        }
        showToast(isZh ? '代码已复制' : 'Code copied');
        btn.classList.add('copied');
        btn.innerHTML = `<i data-lucide="check" aria-hidden="true"></i><span>${copiedLabel}</span>`;
        window.lucide?.createIcons();
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = `<i data-lucide="copy" aria-hidden="true"></i><span>${copyLabel}</span>`;
          window.lucide?.createIcons();
        }, 1600);
      });

      wrap.append(btn);
    });
  }

  function initBackToTop() {
    if (document.getElementById('backToTop')) return;
    const radius = 20;
    const circumference = 2 * Math.PI * radius;

    const btn = document.createElement('button');
    btn.id = 'backToTop';
    btn.type = 'button';
    btn.dataset.i18nAriaLabel = 'btn.backToTop';
    btn.setAttribute('aria-label', window.LangManager?.translate('btn.backToTop') || 'Back to top');
    btn.innerHTML = `
      <svg class="progress-ring" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="${radius}"
          stroke-dasharray="${circumference.toFixed(2)}"
          stroke-dashoffset="${circumference.toFixed(2)}"></circle>
      </svg>
      <i data-lucide="arrow-up" aria-hidden="true"></i>`;
    document.body.append(btn);

    const circle = btn.querySelector('circle');
    let lastVisible = null;
    scrollCallbacks.push((fraction, scrollY) => {
      const visible = scrollY > 260;
      if (visible !== lastVisible) {
        lastVisible = visible;
        btn.classList.toggle('show', visible);
      }
      circle.style.strokeDashoffset = (circumference * (1 - fraction)).toFixed(2);
    });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    });
  }

  function initScrollReveal() {
    if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      entries => {
        let batchIdx = 0;
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Math.min(batchIdx * 36, 144);
          batchIdx++;
          if (delay > 0) {
            el.style.transitionDelay = delay + 'ms';
            el.addEventListener('transitionend', () => {
              el.style.transitionDelay = '';
            }, { once: true });
          }
          el.classList.add('is-revealed');
          observer.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -24px 0px', threshold: 0.01 }
    );

    function observeActiveBlocks() {
      const lang = window.LangManager?.get() || 'en';
      const scope = article.querySelector('.lang-' + lang) || article;
      // Target individual blocks inside both flat articles and <section>-wrapped chapters
      const contentBlocks = Array.from(
        scope.querySelectorAll(
          '.article-content :is(h2, h3, h4, p, ul, ol, blockquote, .code-block-wrap, .image-zoom, table, .image-gallery), .gallery .photo-card'
        )
      ).filter(el => !el.hidden && !el.closest('.toc, blockquote, li, .image-gallery > *'));

      const targets = [...contentBlocks, ...document.querySelectorAll('.article-turns a')];
      const viewHeight = window.innerHeight;

      targets.forEach(el => {
        if (el.classList.contains('is-revealed')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < viewHeight * 0.96) {
          el.classList.remove('reveal-item');
          el.classList.add('is-revealed');
        } else {
          el.classList.add('reveal-item');
          observer.observe(el);
        }
      });
    }

    observeActiveBlocks();
    window.addEventListener('langchange', () => {
      const lang = window.LangManager?.get() || 'en';
      const activeBlock = article.querySelector('.lang-' + lang);
      if (activeBlock) {
        activeBlock.classList.remove('lang-switching');
        void activeBlock.offsetWidth;
        activeBlock.classList.add('lang-switching');
      }
      requestAnimationFrame(observeActiveBlocks);
    });
  }

  function updateTitle() {
    const title = getActiveTitleText();
    document.title = title;
    if (toolbarTitleBtn) {
      toolbarTitleBtn.textContent = title;
      toolbarTitleBtn.title = window.LangManager?.translate('btn.backToTop') || 'Back to top';
    }
  }

  function initContents() {
    const sources = article.querySelectorAll('.toc');
    if (!sources.length) return;

    // The original lists remain usable inline if the floating navigation can't run.
    sources.forEach(source => {
      source.hidden = true;
      const heading = source.previousElementSibling;
      if (heading?.matches('h2')) heading.hidden = true;
    });

    const wrapper = document.createElement('nav');
    wrapper.className = 'floating-toc-wrapper';
    wrapper.innerHTML = `
      <button type="button" class="floating-toc-handle" aria-controls="reading-contents" aria-expanded="false">
        <i data-lucide="list" aria-hidden="true"></i>
      </button>
      <div id="reading-contents" class="floating-toc-content" inert>
        <h2></h2>
      </div>`;
    document.body.append(wrapper);
    const handle = wrapper.querySelector('button');
    const panel = wrapper.querySelector('.floating-toc-content');
    const title = panel.querySelector('h2');
    let headings = [];
    let pinned = false;

    function highlight() {
      if (panel.inert) return;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const active = headings.filter(item => atEnd || item.heading.getBoundingClientRect().top <= 120).pop();
      headings.forEach(item => {
        item.link.classList.toggle('active', item === active);
        if (item === active) item.link.setAttribute('aria-current', 'location');
        else item.link.removeAttribute('aria-current');
      });
    }

    function toggle(open, pin = false) {
      pinned = pin;
      wrapper.classList.toggle('visible', open);
      handle.setAttribute('aria-expanded', String(open));
      panel.inert = !open;
      if (open) highlight();
    }

    function update() {
      toggle(false);
      const language = window.LangManager.get();
      const label = window.LangManager.translate('reading.contents');
      handle.title = label;
      handle.setAttribute('aria-label', label);
      wrapper.setAttribute('aria-label', label);
      title.textContent = label;
      const sourceList = article.querySelector('.lang-' + language + ' .toc ul');
      if (!sourceList) return;
      const list = sourceList.cloneNode(true);
      panel.replaceChildren(title, list);
      headings = Array.from(list.querySelectorAll('a[href^="#"]'), link => ({
        link,
        heading: document.getElementById(decodeURIComponent(link.hash.slice(1)))
      })).filter(item => item.heading);

      // Shared bookmarks formerly pointed to duplicate IDs in both language sections.
      const hash = location.hash.replace(/-zh$/, '');
      const target = headings.find(item => item.link.hash.replace(/-zh$/, '') === hash);
      if (target && target.link.hash !== location.hash) {
        if (location.protocol === 'file:') location.hash = target.link.hash;
        else history.replaceState(history.state, '', target.link.hash);
        target.heading.scrollIntoView({ behavior: 'instant' });
      }
    }

    handle.addEventListener('click', () => toggle(!pinned, !pinned));
    wrapper.addEventListener('pointerenter', event => {
      if (!pinned && event.pointerType === 'mouse') toggle(true);
    });
    wrapper.addEventListener('pointerleave', () => {
      if (!pinned && !panel.contains(document.activeElement)) toggle(false);
    });
    panel.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      toggle(false);
      const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (target) setTimeout(() => flashHeading(target), 220);
    });
    document.addEventListener('click', event => {
      if (!wrapper.contains(event.target)) toggle(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.inert) {
        toggle(false);
        handle.focus();
      }
    });
    wrapper.addEventListener('focusout', event => {
      if (event.relatedTarget && !wrapper.contains(event.relatedTarget)) toggle(false);
    });
    scrollCallbacks.push(highlight);
    window.addEventListener('langchange', update);
    update();
  }

  function initImageViewer() {
    const photos = article.querySelectorAll('.photo-card, .article-content picture:not(.photo-card picture)');
    if (!photos.length || !window.HTMLDialogElement) return;
    document.body.insertAdjacentHTML('beforeend', `
      <dialog class="lightbox" id="lightbox" aria-labelledby="photo-caption">
        <button type="button" data-i18n-aria-label="reading.close"><i data-lucide="x" aria-hidden="true"></i></button>
        <img alt="">
        <p id="photo-caption"></p>
        <a target="_blank" rel="noopener"><span data-i18n="reading.original"></span>
          <i data-lucide="arrow-up-right" aria-hidden="true"></i>
        </a>
      </dialog>`);
    const dialog = document.getElementById('lightbox');
    const image = dialog.querySelector('img');
    const caption = dialog.querySelector('p');
    const original = dialog.querySelector('a');
    photos.forEach(photo => {
      const source = photo.querySelector('img');
      let trigger = photo;
      if (photo.matches('picture')) {
        trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'image-zoom';
        const lang = photo.closest('.lang-zh') ? 'zh' : 'en';
        const label = lang === 'zh' ? '放大图片' : 'Enlarge image';
        trigger.title = label;
        trigger.setAttribute('aria-label', [label, source.alt].filter(Boolean).join(' '));
        photo.before(trigger);
        trigger.append(photo);
      }
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.addEventListener('click', () => {
        image.src = source.currentSrc || source.src;
        original.href = source.src;
        const title = photo.querySelector('.lang-' + LangManager.get());
        caption.textContent = title?.textContent || source.alt || LangManager.translate('reading.enlarge');
        dialog.showModal();
      });
    });
    dialog.addEventListener('click', event => {
      if (!event.target.closest('a')) dialog.close();
    });
    dialog.addEventListener('close', () => image.removeAttribute('src'));
  }

  initPageTurns();
  initReadingTime();
  initInlineCodeHints();
  initHeadingAnchors();
  initCodeCopyButtons();
  initBackToTop();
  initContents();
  initImageViewer();
  initScrollTracker();
  initScrollReveal();
  updateTitle();
  window.lucide?.createIcons();
  window.addEventListener('langchange', updateTitle);
})();
