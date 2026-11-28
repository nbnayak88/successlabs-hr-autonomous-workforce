'use strict';

function setupComponentTour(render) {
  const panel = document.getElementById('component-tour');
  const previous = document.getElementById('tour-previous');
  const next = document.getElementById('tour-next');
  const position = document.getElementById('tour-position');
  let index = 0;

  previous.addEventListener('click', () => {
    if (previous.disabled) return;
    index -= 1;
    render();
    if (previous.disabled && !next.disabled) next.focus();
  });
  next.addEventListener('click', () => {
    if (next.disabled) return;
    index += 1;
    render();
    if (next.disabled && !previous.disabled) previous.focus();
  });

  return {
    items(matches, active, reset) {
      if (reset) index = 0;
      panel.hidden = !active || !matches.length;
      if (panel.hidden) return matches;
      index = Math.min(index, matches.length - 1);
      previous.disabled = index === 0;
      next.disabled = index === matches.length - 1;
      position.textContent = 'Component ' + (index + 1) + ' of ' + matches.length;
      return [matches[index]];
    }
  };
}
