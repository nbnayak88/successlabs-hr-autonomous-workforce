'use strict';

const node = (tag, value, className) => {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  if (className) element.className = className;
  return element;
};

const byId = id => document.getElementById(id);
const nav = byId('nav');
const toggle = byId('toggle');
const moduleSelect = byId('module');

function setNavigation(open) {
  nav.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
}
setNavigation(matchMedia('(min-width: 701px)').matches);
toggle.addEventListener('click', () => setNavigation(nav.hidden));

let progressFrame;
function updateProgress() {
  cancelAnimationFrame(progressFrame);
  progressFrame = requestAnimationFrame(() => {
    const root = document.scrollingElement;
    const distance = root.scrollHeight - root.clientHeight;
    const fraction = distance > 0 ? Math.min(1, Math.max(0, root.scrollTop / distance)) : 0;
    byId('reading').style.width = fraction * 100 + '%';
  });
}
window.addEventListener('scroll', updateProgress, {passive: true});
window.addEventListener('resize', updateProgress);
new ResizeObserver(updateProgress).observe(document.body);

function sourceLink(label, url) {
  const link = node('a', label);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function componentView(component, children, modules, streams, expanded) {
  const branch = children.has(component.code);
  const wrapper = node(branch ? 'details' : 'article', null, branch ? 'branch' : 'leaf');
  const heading = node(branch ? 'summary' : 'div');
  heading.append(node('span', component.code, 'component-code'), node('span', component.description, 'description'));
  wrapper.append(heading);
  const meta = node('div', null, 'meta');
  meta.append(node('span', component.modules.map(id => modules.get(id).name).join(' · ')));
  meta.append(node('span', component.lifecycle + ' · ' + component.verification));
  for (const key of component.streams || []) {
    const stream = streams.get(key);
    const link = sourceLink(key, stream.url);
    link.className = 'stream-tag';
    link.title = stream.title + (key === component.streams[0] ? ' (primary)' : ' (related)');
    meta.append(link);
  }
  component.sources.forEach((url, i) => meta.append(sourceLink(i ? 'SAP source ' + (i + 1) : 'SAP source', url)));
  if (component.lifecycleSource) meta.append(sourceLink('Lifecycle evidence', component.lifecycleSource));
  const copy = node('button', 'Copy code');
  copy.type = 'button';
  copy.setAttribute('aria-label', 'Copy ' + component.code);
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(component.code);
      copy.textContent = 'Copied';
      byId('copy-status').textContent = 'Copied ' + component.code;
    } catch {
      copy.textContent = 'Copy unavailable';
      byId('copy-status').textContent = 'Select the displayed code to copy it manually.';
    }
  });
  meta.append(copy);
  wrapper.append(meta);
  if (branch) {
    wrapper.open = expanded;
    const nested = node('div', null, 'children');
    for (const child of children.get(component.code)) nested.append(componentView(child, children, modules, streams, expanded));
    wrapper.append(nested);
  }
  return wrapper;
}

async function load() {
  const response = await fetch('components.json');
  if (!response.ok) throw new Error('Component data could not be loaded');
  const data = await response.json();
  const modules = new Map(data.modules.map(module => [module.id, module]));
  const entries = [...data.components];
  const streams = new Map(data.streams.map(stream => [stream.code, stream]));
  const streamSelect = byId('stream');
  const domainNames = {HR:'Human Capital', CRM:'Customer Experience', FI:'Finance', PROC:'Procurement',
    SCM:'Supply Chain', BTM:'Business Transformation', LIT:'Leadership and Identity Transformation'};
  for (const [prefix, name] of Object.entries(domainNames)) {
    const group = node('optgroup');
    group.label = name;
    for (const stream of data.streams.filter(item => item.code.startsWith(prefix))) {
      const option = node('option', stream.code + ' · ' + stream.title + ' (' + stream.count + ')');
      option.value = stream.code;
      group.append(option);
    }
    streamSelect.append(group);
  }
  for (const module of data.modules) {
    for (const code of module.candidates) {
      entries.push({code, description: 'Routing component candidate', modules: [module.id], parent: '',
        lifecycle: 'Unconfirmed', verification: 'Unverified candidate', sources: []});
    }
    const option = node('option', module.name);
    option.value = module.id;
    moduleSelect.append(option);
  }
  const navButtons = new Map();
  const hrStreams = data.streams.filter(stream => /^HR\d{2}$/.test(stream.code));
  for (const stream of [{code: '', title: 'All HR pathways', count: data.components.length}, ...hrStreams]) {
    const button = node('button');
    button.type = 'button';
    const title = stream.code ? stream.code + ' · ' + stream.title.replace(/^Architecting /, '') : stream.title;
    button.append(node('span', title), node('span', String(stream.count)));
    button.addEventListener('click', () => {
      streamSelect.value = stream.code;
      render(true);
      if (matchMedia('(max-width: 700px)').matches) {
        setNavigation(false);
        toggle.focus();
      }
    });
    navButtons.set(stream.code, button);
    nav.append(button);
  }
  const query = byId('query');
  const lifecycle = byId('lifecycle');
  const verification = byId('verification');
  const results = byId('results');
  const tour = setupComponentTour(() => render());
  function render(reset = false) {
    const term = query.value.toLowerCase().trim();
    const selection = moduleSelect.value;
    const activeModule = modules.get(Number(selection));
    const counts = byId('metrics');
    counts.replaceChildren(
      node('span', data.components.length + ' unique SAP-published codes'),
      node('span', activeModule ? activeModule.codes.length + ' verified in this module' : '18 requested + 4 supplementary workstreams reviewed'),
      node('span', 'Verified ' + data.date + ' IST'),
      node('span', 'Authenticated registry coverage unverified')
    );
    for (const [id, button] of navButtons) button.setAttribute('aria-current', String(id === streamSelect.value));
    const filtered = entries.filter(item => (!term || (item.code + ' ' + item.description).toLowerCase().includes(term)) &&
      (!activeModule || item.modules.includes(activeModule.id)) &&
      (!streamSelect.value || item.streams?.includes(streamSelect.value)) &&
      (!lifecycle.value || item.lifecycle === lifecycle.value) &&
      (!verification.value || item.verification === verification.value));
    const displayed = tour.items(filtered, streamSelect.value, reset, data.components);
    const visible = new Set(displayed.map(item => item.code));
    const children = new Map();
    const roots = [];
    for (const item of displayed) {
      let parent = item.parent;
      while (parent && !visible.has(parent)) parent = parent.includes('-') ? parent.slice(0, parent.lastIndexOf('-')) : '';
      if (!parent) {
        roots.push(item);
        continue;
      }
      if (!children.has(parent)) children.set(parent, []);
      children.get(parent).push(item);
    }
    results.replaceChildren(...roots.map(item => componentView(item, children, modules, streams, Boolean(term || streamSelect.value))));
    const empty = lifecycle.value === 'Active' ? ' No code has verified current selectability.' : '';
    byId('result-count').textContent = filtered.length + ' matching entries.' + empty;
    updateProgress();
  }
  query.addEventListener('input', () => render(true));
  for (const select of [moduleSelect, lifecycle, verification, streamSelect]) select.addEventListener('change', () => render(true));
  render();
}

load().catch(() => {
  byId('result-count').textContent = 'The component data could not be loaded. The CSV and Excel downloads remain available.';
});
