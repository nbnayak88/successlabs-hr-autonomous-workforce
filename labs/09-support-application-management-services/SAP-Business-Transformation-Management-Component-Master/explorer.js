'use strict';
const byId = id => document.getElementById(id);
function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}
function link(text, url) {
  const anchor = element('a', text);
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  return anchor;
}
const nav = byId('streams');
const toggle = byId('toggle');
function setNav(open) {
  nav.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
}
setNav(matchMedia('(min-width: 691px)').matches);
toggle.addEventListener('click', () => setNav(nav.hidden));
let frame;
function progress() {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const scroll = document.scrollingElement;
    const distance = scroll.scrollHeight - scroll.clientHeight;
    const ratio = distance > 0 ? Math.min(1, Math.max(0, scroll.scrollTop / distance)) : 0;
    byId('progress').style.width = ratio * 100 + '%';
  });
}
window.addEventListener('scroll', progress, {passive: true});
window.addEventListener('resize', progress);
new ResizeObserver(progress).observe(document.body);

function componentView(entry) {
  const article = element('article');
  article.append(element('code', entry.code), element('span', ' · ' + entry.description));
  const meta = element('div');
  meta.className = 'metadata';
  meta.append(element('span', entry.product + ' · ' + entry.context));
  meta.append(element('span', 'Academy: ' + entry.streams.join(', ')));
  entry.sources.slice(0, 3).forEach((source, i) => meta.append(link(i ? 'SAP source ' + (i + 1) : 'SAP source', source)));
  const copy = element('button', 'Copy code');
  copy.type = 'button';
  copy.setAttribute('aria-label', 'Copy ' + entry.code);
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(entry.code);
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Select code to copy';
    }
  });
  meta.append(copy);
  article.append(meta);
  return article;
}

async function load() {
  const response = await fetch('components.json?v=business-network');
  if (!response.ok) throw new Error('Unable to retrieve components');
  const {components, pathways, portfolio, date} = await response.json();
  byId('metrics').textContent = components.length + ' unique SAP-public codes · 12 BTM pathways · 4 technical categories · Verified ' + date + ' IST';
  for (const [section, title, url, description] of portfolio) {
    const row = element('p');
    row.append(element('strong', section + ' · '), link(title, url), element('span', ' · ' + description));
    byId('portfolio').append(row);
  }
  const product = byId('product');
  for (const name of [...new Set(components.map(entry => entry.product))].sort()) {
    const option = element('option', name);
    option.value = name;
    product.append(option);
  }
  const buttons = new Map();
  let selected = '';
  const search = byId('query');
  const tour = setupComponentTour(() => render());
  function render(reset = false) {
    const term = search.value.trim().toLowerCase();
    const matches = components.filter(entry =>
      (!selected || entry.streams.includes(selected)) &&
      (!product.value || entry.product === product.value) &&
      (!term || (entry.code + ' ' + entry.description + ' ' + entry.product).toLowerCase().includes(term)));
    const scenario = byId('scenario');
    scenario.replaceChildren();
    const pathway = pathways.find(row => row[0] === selected);
    if (pathway) scenario.append(element('p', pathway[2]), element('p', pathway[3]), ...(pathway[5] ? [link('Learning Township pathway', pathway[5])] : []));
    const references = portfolio.filter(row => row[3].split(', ').includes(selected));
    if (references.length) {
      const details = element('details');
      details.append(element('summary', 'SAP documentation for this pathway (' + references.length + ')'));
      const list = element('ul');
      for (const [, title, url] of references) {
        const item = element('li');
        item.append(link(title, url));
        list.append(item);
      }
      details.append(list);
      scenario.append(details);
    }
    byId('result').textContent = matches.length + ' matching components.';
    byId('components').replaceChildren(...tour.items(matches, selected, reset, components).map(componentView));
    for (const [key, button] of buttons) button.setAttribute('aria-current', String(key === selected));
    progress();
  }
  for (const [code, title, , , count] of [['', 'All transformation pathways', '', '', components.length], ...pathways]) {
    if (code === 'TECH01') nav.append(element('h2', 'Technical continuation'));
    const button = element('button', (code ? code + ' · ' : '') + title);
    button.type = 'button';
    button.append(element('span', String(count)));
    button.addEventListener('click', () => {
      selected = code;
      if (matchMedia('(max-width: 690px)').matches) setNav(false);
      render(true);
    });
    buttons.set(code, button);
    nav.append(button);
  }
  search.addEventListener('input', () => render(true));
  product.addEventListener('change', () => render(true));
  render();
}
load().catch(() => { byId('metrics').textContent = 'Component data could not be loaded. The CSV and Excel downloads remain available.'; });
