'use strict';

function setupComponentTour(render) {
  const panel = document.getElementById('component-tour');
  const previous = document.getElementById('tour-previous');
  const next = document.getElementById('tour-next');
  const position = document.getElementById('tour-position');
  const restart = document.getElementById('tour-restart');
  const open = document.getElementById('tour-directory-open');
  const dialog = document.getElementById('tour-directory');
  const title = document.getElementById('tour-directory-title');
  const list = document.getElementById('tour-directory-list');
  let index = 0;
  let stream = '';
  let registry = [];

  open.addEventListener('click', () => {
    const entries = registry.filter(item => item.streams?.includes(stream));
    title.textContent = stream + ' · All components (' + entries.length + ')';
    list.replaceChildren(...entries.map(item => {
      const row = document.createElement('li');
      const code = document.createElement('code');
      code.textContent = item.code;
      row.append(code, ' · ' + item.description);
      return row;
    }));
    dialog.showModal();
  });
  dialog.addEventListener('close', () => open.focus());
  restart.addEventListener('click', () => {
    index = 0;
    render();
    if (!next.disabled) next.focus();
  });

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
    items(matches, pathway, reset, components) {
      stream = pathway;
      registry = components;
      if (reset) index = 0;
      panel.hidden = !pathway;
      if (panel.hidden) return matches;
      if (!matches.length) {
        previous.disabled = true;
        next.disabled = true;
        restart.hidden = true;
        position.textContent = '0 matching components';
        return matches;
      }
      index = Math.min(index, matches.length - 1);
      previous.disabled = index === 0;
      next.disabled = index === matches.length - 1;
      restart.hidden = !next.disabled || matches.length < 2;
      position.textContent = 'Component ' + (index + 1) + ' of ' + matches.length;
      return [matches[index]];
    }
  };
}
