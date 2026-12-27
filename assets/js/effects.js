// Global interactive enhancements: progress back-to-top, scroll reveals, and uptime counter

document.addEventListener('DOMContentLoaded', function () {
  initBackToTop();
  initUptimeCounter();
  initScrollReveals();
});

function initBackToTop() {
  var btn = document.getElementById('backToTop');
  if (!btn || document.body.classList.contains('reading-page')) return;

  // Inject circular scroll-progress ring to match the reading page
  var radius = 20;
  var circumference = 2 * Math.PI * radius;
  if (!btn.querySelector('.progress-ring')) {
    btn.insertAdjacentHTML(
      'afterbegin',
      '<svg class="progress-ring" viewBox="0 0 44 44" aria-hidden="true">' +
        '<circle cx="22" cy="22" r="' + radius + '" ' +
        'stroke-dasharray="' + circumference.toFixed(2) + '" ' +
        'stroke-dashoffset="' + circumference.toFixed(2) + '"></circle>' +
      '</svg>'
    );
  }
  var circle = btn.querySelector('circle');
  var pending = false;

  function update() {
    pending = false;
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var fraction = Math.max(0, Math.min(1, scrollTop / maxScroll));
    btn.classList.toggle('show', scrollTop > 220);
    if (circle) {
      circle.style.strokeDashoffset = (circumference * (1 - fraction)).toFixed(2);
    }
  }

  function schedule() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  btn.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  });
  update();
}

function initScrollReveals() {
  if (document.body.classList.contains('reading-page')) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  var targets = Array.from(document.querySelectorAll(
    '.profile-photo, .profile-info > *, .picks li, .skill-card, .apps-link, .uptime-section, .page-intro > *, .filter-section, .article-grid .article-card, .apps-grid .app-card'
  ));
  if (!targets.length) return;

  var observer = new IntersectionObserver(function (entries) {
    var batch = 0;
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var delay = Math.min(batch * 45, 220);
      batch++;
      if (delay > 0) {
        el.style.transitionDelay = delay + 'ms';
        el.addEventListener('transitionend', function () {
          el.style.transitionDelay = '';
        }, { once: true });
      }
      el.classList.add('is-revealed');
      observer.unobserve(el);
    });
  }, { rootMargin: '0px 0px -24px 0px', threshold: 0.04 });

  var vh = window.innerHeight;
  var aboveFoldIdx = 0;
  targets.forEach(function (el) {
    var rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.94) {
      el.classList.add('reveal-up');
      var delay = Math.min(aboveFoldIdx * 42, 240);
      aboveFoldIdx++;
      el.style.transitionDelay = delay + 'ms';
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          el.classList.add('is-revealed');
          el.addEventListener('transitionend', function () {
            el.style.transitionDelay = '';
          }, { once: true });
        });
      });
    } else {
      el.classList.add('reveal-up');
      observer.observe(el);
    }
  });
}

function initUptimeCounter() {
  var dEl = document.getElementById('uptime-days');
  var hEl = document.getElementById('uptime-hours');
  var mEl = document.getElementById('uptime-mins');
  var sEl = document.getElementById('uptime-secs');
  if (!dEl || !hEl || !mEl || !sEl) return;
  var launch = new Date('2023-10-08T13:13:00+08:00');
  function tick() {
    var diff = Math.floor((Date.now() - launch) / 1000);
    dEl.textContent = String(Math.floor(diff / 86400)).padStart(3, '0');
    hEl.textContent = String(Math.floor(diff % 86400 / 3600)).padStart(2, '0');
    mEl.textContent = String(Math.floor(diff % 3600 / 60)).padStart(2, '0');
    sEl.textContent = String(diff % 60).padStart(2, '0');
  }
  tick();
  setInterval(tick, 1000);
}
