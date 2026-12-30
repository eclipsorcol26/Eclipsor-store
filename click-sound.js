// ECLIPSOR — sonido de clic sutil para controles y enlaces.
(() => {
  const clickSound = new Audio('eclipsor-clic-sutil.wav');
  clickSound.preload = 'auto';
  clickSound.volume = 0.55;

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const control = target.closest('button, a, [role="button"]');
    if (!control || control.hasAttribute('disabled') || control.getAttribute('aria-disabled') === 'true') return;

    try {
      const tap = clickSound.cloneNode();
      tap.volume = 0.55;
      tap.play().catch(() => {});
    } catch (_) {}
  }, { capture: true });
})();
