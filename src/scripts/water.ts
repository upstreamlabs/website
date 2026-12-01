const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)');

document.addEventListener('pointerdown', (event) => {
  if (!motionAllowed.matches || event.button !== 0 || !(event.target instanceof Element)) return;
  const button = event.target.closest<HTMLElement>('.btn-primary, .btn-secondary, [data-ripple]');
  if (!button || button.matches(':disabled, [aria-disabled="true"]')) return;

  const bounds = button.getBoundingClientRect();
  const diameter = 2 * Math.hypot(bounds.width, bounds.height);
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.setAttribute('aria-hidden', 'true');
  ripple.style.width = ripple.style.height = `${diameter}px`;
  ripple.style.left = `${event.clientX - bounds.left - button.clientLeft - diameter / 2}px`;
  ripple.style.top = `${event.clientY - bounds.top - button.clientTop - diameter / 2}px`;
  const remove = () => ripple.remove();
  ripple.addEventListener('animationend', remove, { once: true });
  ripple.addEventListener('animationcancel', remove, { once: true });
  button.append(ripple);
});

motionAllowed.addEventListener('change', () => {
  if (!motionAllowed.matches) document.querySelectorAll('.ripple').forEach((ripple) => ripple.remove());
});

const loopObserver = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    target.classList.toggle('is-offscreen', !isIntersecting);
  }
});

document.addEventListener('astro:page-load', () => {
  for (const headline of document.querySelectorAll<HTMLElement>('.text-gradient')) {
    headline.dataset.flowText = headline.textContent?.trim();
    headline.dataset.waterLoop = '';
  }
  for (const loop of document.querySelectorAll('[data-water-loop]')) loopObserver.observe(loop);
});

document.addEventListener('astro:before-swap', () => loopObserver.disconnect());
