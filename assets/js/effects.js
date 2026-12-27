document.addEventListener('DOMContentLoaded', function () {
  initBackToTop();
  initUptimeCounter();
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
