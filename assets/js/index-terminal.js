// Leave the postcard readable if animations are disabled or unavailable.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && Element.prototype.animate) {
  document.querySelectorAll('.postcard > *').forEach((part, i) => {
    part.animate(
      [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }],
      { duration: 440, delay: i * 65, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }
    );
  });
}
