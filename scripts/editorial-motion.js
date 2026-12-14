/* Tipografía progresiva: el título está completo y es legible sin JavaScript. */
(() => {
  'use strict';

  const title = document.querySelector('#hero-title');
  if (!title || !('IntersectionObserver' in window)) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Con reducción activa no se divide ni anima el texto.
  if (reducedMotion.matches) return;

  let index = 0;
  title.querySelectorAll('[data-motion-line]').forEach(line => {
    const text = line.textContent;
    const fragment = document.createDocumentFragment();
    for (const character of text) {
      if (character === ' ') {
        fragment.append(document.createTextNode(' '));
        continue;
      }
      const letter = document.createElement('span');
      letter.className = 'motion-letter';
      letter.textContent = character;
      letter.style.setProperty('--letter-index', String(index++));
      fragment.append(letter);
    }
    // El nombre accesible sigue siendo el texto completo del h1, no letras aisladas.
    line.setAttribute('aria-hidden', 'true');
    line.replaceChildren(fragment);
  });

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add(entry.target === title ? 'letters-enter' : 'photo-enter');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.2 });
  observer.observe(title);
  document.querySelectorAll('.park-index .route-photo').forEach(photo => observer.observe(photo));

  reducedMotion.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    title.classList.remove('letters-enter');
  });
})();
