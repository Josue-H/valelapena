/* Prueba acotada: composición con scroll y repetición manual, sin alterar la imagen. */
(() => {
  'use strict';
  const scene = document.querySelector('#alameda');
  const button = document.querySelector('#alameda-replay');
  if (!scene || !button) return;
  const photo = scene.querySelector('.alameda-figure');
  const heading = scene.querySelector('h2');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let pending = 0;
  let animations = [];

  function update() {
    pending = 0;
    if (reduced.matches || !visible) return;
    const bounds = scene.getBoundingClientRect();
    const progress = Math.max(-1, Math.min(1, (innerHeight / 2 - bounds.top - bounds.height / 2) / innerHeight));
    scene.style.setProperty('--scene-shift', `${progress * 32}px`);
    scene.style.setProperty('--scene-tilt', `${progress * 1.8}deg`);
    scene.style.setProperty('--title-shift', `${progress * -20}px`);
  }
  function schedule() {
    if (!reduced.matches && visible && !pending) pending = requestAnimationFrame(update);
  }
  function reset() {
    animations.forEach(animation => animation.cancel());
    animations = [];
    scene.style.removeProperty('--scene-shift');
    scene.style.removeProperty('--scene-tilt');
    scene.style.removeProperty('--title-shift');
    button.hidden = reduced.matches || typeof photo.animate !== 'function';
    schedule();
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      schedule();
    }).observe(scene);
  } else visible = true;
  addEventListener('scroll', schedule, {passive: true});
  addEventListener('resize', schedule, {passive: true});
  reduced.addEventListener('change', reset);
  button.addEventListener('click', () => {
    if (reduced.matches || typeof photo.animate !== 'function') return;
    animations.forEach(animation => animation.cancel());
    const timing = {duration: 1300, easing: 'cubic-bezier(.2,.7,.2,1)'};
    animations = [
      photo.animate([{transform: 'translateY(0) rotate(0)'}, {transform: 'translateY(-12px) rotate(-1.3deg)', offset: .45}, {transform: getComputedStyle(photo).transform}], timing),
      heading.animate([{transform: 'translateX(0)'}, {transform: 'translateX(14px)', offset: .45}, {transform: getComputedStyle(heading).transform}], timing)
    ];
  });
  reset();
})();
