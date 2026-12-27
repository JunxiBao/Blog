// Global effects & enhancements

document.addEventListener('DOMContentLoaded', function () {
  initBackToTop();
  initUptimeCounter();
});

function initBackToTop() {
  var btn = document.getElementById('backToTop');
  if (!btn) return;
  function handleScroll() {
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    btn.classList.toggle('show', scrollTop > 200);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });
  handleScroll();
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
