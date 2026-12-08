/* Búsquedas por localidad: no se inventan coordenadas ni polígonos de sectores. */
(() => {
  'use strict';
  const places = [
    { name: 'Cabecera municipal', query: 'Parque Central, Chimaltenango, Guatemala' },
    { name: 'Buena Vista Norte y Sur', query: 'Aldea Buena Vista, municipio de Chimaltenango, Guatemala' },
    { name: 'Santa Isabel I y II', query: 'Bomberos municipales Santa Isabel, Chimaltenango, Guatemala' },
    { name: 'La Alameda, sector C', query: 'La Alameda Sector C, municipio de Chimaltenango, Guatemala' }
  ];
  const buttons = [...document.querySelectorAll('.place-item[data-place]')];
  const frame = document.querySelector('#sector-map');
  const host = document.querySelector('#map-embed');
  const placeholder = document.querySelector('#map-placeholder');
  const status = document.querySelector('#map-status');
  const external = document.querySelector('#map-external');
  if (!frame || !host || !placeholder || !status || !external) return;

  let selected = 0;
  let displayed = -1;
  function showPlace(index) {
    if (!Number.isInteger(index) || !places[index]) return;
    selected = index;
    const place = places[index];
    const query = encodeURIComponent(place.query);
    buttons.forEach(button => {
      const active = Number(button.dataset.place) === index;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    frame.title = `Mapa de referencia: ${place.name}, Chimaltenango`;
    external.href = `https://www.google.com/maps/search/?api=1&query=${query}`;
    placeholder.hidden = true;
    host.hidden = false;
    if (displayed !== index) {
      frame.src = `https://maps.google.com/maps?hl=es&q=${query}&z=14&output=embed`;
      displayed = index;
    }
    status.textContent = place.name;
  }
  buttons.forEach(button => {
    button.setAttribute('aria-controls', 'map-embed');
    button.setAttribute('aria-pressed', String(Number(button.dataset.place) === selected));
    button.addEventListener('click', () => showPlace(Number(button.dataset.place)));
  });
  document.querySelector('#load-map')?.addEventListener('click', () => showPlace(selected));
})();
