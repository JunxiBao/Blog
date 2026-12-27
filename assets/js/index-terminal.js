// Choreographed cover entrance; remains fully readable if animations are disabled.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && Element.prototype.animate) {
  const header = document.querySelector('.postcard-header');
  if (header) {
    header.animate(
      [{ opacity: 0, transform: 'translate3d(0, -10px, 0)' }, { opacity: 1, transform: 'none' }],
      { duration: 520, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' }
    );
  }
  document.querySelectorAll('.postcard > *').forEach((part, i) => {
    part.animate(
      [{ opacity: 0, transform: 'translate3d(0, 16px, 0)' }, { opacity: 1, transform: 'none' }],
      { duration: 560, delay: 80 + i * 85, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' }
    );
  });
}
