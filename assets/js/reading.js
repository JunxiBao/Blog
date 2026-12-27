(() => {
  const article = document.querySelector('.article-card');

  // Archive order, including only local articles. Titles come from the same dictionary as the archive.
  const articles = [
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

  function initPageTurns() {
    const index = articles.findIndex(([file]) => location.pathname.endsWith('/' + file));
    if (index < 0) return;
    const toolbar = document.querySelector('.reading-toolbar');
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
    const number = String(index + 1).padStart(2, '0');
    toolbar.insertAdjacentHTML('beforeend', `
      <span class="folio" aria-hidden="true">${number} / ${articles.length}</span>
      <span class="reading-progress" aria-hidden="true"></span>`);
    const bar = toolbar.querySelector('.reading-progress');
    let pending = false;
    function update() {
      pending = false;
      const bounds = article.getBoundingClientRect();
      const top = toolbar.offsetHeight;
      const distance = bounds.height - (window.innerHeight - top);
      const fraction = distance <= 0 ? 1 : (top - bounds.top) / distance;
      bar.style.transform = 'scaleX(' + Math.max(0, Math.min(1, fraction)) + ')';
    }
    function schedule() {
      if (!pending) requestAnimationFrame(update);
      pending = true;
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('langchange', schedule);
    if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(article);
    update();
  }

  function updateTitle() {
    const language = window.LangManager.get();
    document.title = article.querySelector('.lang-' + language + ' .article-title').textContent.trim();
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
      const active = headings.filter(item => atEnd || item.heading.getBoundingClientRect().top <= 110).pop();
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
      const list = article.querySelector('.lang-' + language + ' .toc ul').cloneNode(true);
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
      if (event.target.closest('a')) toggle(false);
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
    window.addEventListener('scroll', highlight, { passive: true });
    window.addEventListener('langchange', update);
    update();
  }

  function initAlbum() {
    const dialog = document.getElementById('lightbox');
    if (!dialog) return;
    const image = dialog.querySelector('img');
    const caption = dialog.querySelector('p');
    article.querySelectorAll('.photo-card').forEach(card => {
      card.addEventListener('click', () => {
        image.src = card.querySelector('img').dataset.src;
        caption.textContent = card.querySelector('.lang-' + window.LangManager.get()).textContent;
        dialog.showModal();
      });
    });
    dialog.addEventListener('click', () => dialog.close());
  }

  initPageTurns();
  initContents();
  initAlbum();
  updateTitle();
  window.addEventListener('langchange', updateTitle);
})();
