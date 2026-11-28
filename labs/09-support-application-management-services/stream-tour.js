'use strict';

function setupStreamTour(pathways, onSelect) {
  const panel = document.getElementById('stream-tour');
  const picker = document.getElementById('tour-pathway');
  const previous = document.getElementById('tour-previous');
  const next = document.getElementById('tour-next');
  const position = document.getElementById('tour-position');
  picker.add(new Option('All pathways', ''));
  for (const [id, title] of pathways) picker.add(new Option(id + ' · ' + title, id));

  let current = -1;
  function select(id) {
    window.scrollTo(0, 0);
    onSelect(id);
  }
  previous.addEventListener('click', () => {
    if (current >= 0) select(pathways[current - 1]?.[0] ?? '');
  });
  next.addEventListener('click', () => {
    if (current + 1 < pathways.length) select(pathways[current + 1][0]);
  });
  picker.addEventListener('change', () => select(picker.value));
  panel.hidden = false;
  return {
    sync(id) {
      current = pathways.findIndex(([code]) => code === id);
      picker.value = current < 0 ? '' : id;
      previous.disabled = current < 0;
      next.disabled = current === pathways.length - 1;
      next.textContent = current < 0 ? 'Start tour' : 'Next';
      position.textContent = current < 0 ? pathways.length + ' pathways' : (current + 1) + ' of ' + pathways.length;
    }
  };
}
