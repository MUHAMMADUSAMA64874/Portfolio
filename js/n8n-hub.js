import { n8nWorkflows } from './workflows-data.js?v=mu3';
import { icon } from './chrome.js?v=mu3';

// Keep the original file IDs so previously downloaded workflows remain identifiable.
const descriptions = {
  w6: ['Monthly SEO report', 'Four Google Sheets supply keywords, content, backlinks and traffic. I calculate monthly metrics, prepare charts with Ollama, build a slide deck and send the report through Gmail.'],
  w5: ['Daily keyword tracking', 'Batch keywords from Google Sheets, check positions with DataForSEO and flag changes of three places or more.'],
  w4: ['WordPress publishing queue', 'Check a content calendar for the next item, prepare any missing copy and publish the entry to WordPress.'],
  '47': ['Telegram assistant', 'Route incoming messages through Gemini and use a Google Sheets lookup for context.'],
  '48': ['WhatsApp lead capture', 'Extract incoming message fields from a webhook and append the lead to a Google Sheet.'],
  '17': ['Low stock alerts', 'Query MySQL for stock levels and notify a Slack channel when inventory falls below the threshold.'],
  slide: ['Slide deck generation', 'Turn monthly metrics into a Google Slides report and archive the finished presentation in Drive.'],
  overdue: ['Jira ticket reminders', 'Check for overdue issues on a daily schedule and send a reminder through Gmail.'],
  publishing: ['Social publishing', 'Prepare posts from news and evergreen material for LinkedIn and Instagram.'],
  '11': ['Sheets to Notion', 'Clean spreadsheet rows and create a Notion database page for each item.'],
  '14': ['Gmail to Slack', 'Format incoming email as Markdown and send the result to a Slack channel.'],
  local: ['Browser data collection', 'Run a local browser script, process its output in batches and update records in Google Sheets.'],
  ticket: ['WhatsApp support tickets', 'Parse a support message, find matching records in MongoDB and route a reply.'],
  news: ['News roundup', 'Merge RSS feeds, sort the stories and prepare a digest for distribution.']
};

const number = n => String(n).padStart(2, '0');
const workflows = n8nWorkflows.map((w, index) => {
  const [title, description] = descriptions[w.id.split('-')[0]] || [w.title, w.description];
  return { ...w, title, description, number: number(index + 1) };
});
const $ = id => document.getElementById(id);
const stage = $('n8n-viewer-stage');
const filters = $('n8n-filter-bar');
const grid = $('n8n-cards-grid');
const flow = $('n8n-nodes-flow');
const viewport = $('n8n-pipeline-viewport');
const pan = stage.querySelector('.hub-pan');
const preview = workflows.find(w => w.id.startsWith('w6-monthly-')) || workflows[0];
let active;
let zoom = 100;
let exportText;

function element(tag, text, className) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (className) el.className = className;
  return el;
}

// The diagram follows one path. The inspector retains every branch and node.
const glyphs = {
  scheduleTrigger: 'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20ZM12 6v6l4 2',
  manualTrigger: 'M5 3l15 10-7 1 4 6-3 1-4-6-5 5Z',
  set: 'M3 7h4m4 0h10M3 17h10m4 0h4M7 4h4v6H7ZM13 14h4v6h-4Z',
  googleSheets: 'M3 3h18v18H3ZM3 9h18M3 15h18M9 9v12M15 9v12',
  code: 'M7 6l-5 6 5 6M17 6l5 6-5 6M14 3l-4 18',
  executeCommand: 'M4 5l7 7-7 7M12 19h9',
  httpRequest: 'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20ZM2 12h20M12 2q-9 10 0 20 9-10 0-20Z',
  googleSlides: 'M2 4h20v13H2ZM8 21h8M12 17v4M7 9h10M7 12h5',
  gmail: 'M2 5h20v14H2ZM2 5l10 9L22 5',
  googleDrive: 'M8 4h8l6 11-3 5H5l-3-5Zm0 0 6 11m-4-4-5 9m3-5h14',
  telegram: 'M2 11l20-8-4 18-7-6-4 4v-6Zm5 2 10-6-6 8',
  if: 'M2 12h5l6-7h8m-3-3 3 3-3 3M7 12l6 7h8m-3-3 3 3-3 3',
  merge: 'M2 5h5l6 7h8M2 19h5l6-7m5-3 3 3-3 3',
  webhook: 'M5 8V4h14v4M3 12h18M7 16v4h10v-4m-5-8v8',
  database: 'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0Zm0 0v12a9 3 0 1 0 18 0V6m0 6a9 3 0 1 1-18 0',
  extractFromFile: 'M5 2h9l5 5v15H5ZM14 2v6h5M9 13h6M9 17h4',
  rssFeedRead: 'M4 4a16 16 0 0 1 16 16M4 10a10 10 0 0 1 10 10M4 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z',
  chat: 'M3 4h18v13H10l-6 4v-4H3ZM8 9h8M8 13h5',
  node: 'M3 9h6v6H3ZM15 9h6v6h-6ZM9 12h6'
};

function pathStep(node, index) {
  const kind = node.type.split('.').pop();
  const type = kind.replace(/([a-z])([A-Z])/g, '$1 $2');
  const row = element('li');
  const glyph = element('span', undefined, 'node-symbol');
  const key = {
    mySql: 'database', mongoDb: 'database', vectorStoreSupabase: 'database',
    splitOut: 'if', splitInBatches: 'if', aggregate: 'merge', wait: 'scheduleTrigger',
    slack: 'chat', googleGemini: 'chat', agent: 'chat', anthropic: 'chat', openAi: 'chat'
  }[kind] || kind.replace(/Trigger$/, '');
  const path = glyphs[kind] || glyphs[key] || glyphs.node;
  glyph.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
  row.append(glyph, element('span', node.name), element('small', number(index + 1) + ' / ' + type));
  return row;
}

// Resolve actual main connections rather than drawing arrows between unrelated
// nodes that happen to be adjacent in the exported JSON.
function examplePath(nodes, connections) {
  const next = node => connections[node.name]?.main?.flat().map(edge => edge.node) || [];
  const incoming = new Set(nodes.flatMap(next));
  const starts = nodes.filter(n => !incoming.has(n.name) && !n.disabled && next(n).length);
  let node = starts.find(n => /trigger|webhook|cron/i.test(n.type)) || starts[0];
  const path = [];
  while (node && !path.includes(node)) {
    path.push(node);
    node = next(node).map(name => nodes.find(n => n.name === name)).find(n => n && !path.includes(n));
  }
  return path;
}

function updatePan() {
  const end = viewport.scrollWidth - viewport.clientWidth;
  pan.hidden = end <= 1;
  $('path-prev').disabled = viewport.scrollLeft <= 1;
  $('path-next').disabled = viewport.scrollLeft >= end - 1;
}

function movePath(direction) {
  const step = flow.firstElementChild.getBoundingClientRect().width;
  const page = Math.max(1, Math.floor(viewport.clientWidth / step));
  const target = Math.round(viewport.scrollLeft / step) + direction * page;
  viewport.scrollTo({ left: target * step, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}

function setZoom(value) {
  zoom = Math.max(70, Math.min(150, value));
  flow.style.setProperty('--scale', zoom / 100);
  flow.style.fontSize = zoom + '%';
  $('btn-zoom-reset').textContent = zoom + '%';
  $('btn-zoom-reset').setAttribute('aria-label', zoom + '%, reset zoom');
  $('btn-zoom-in').disabled = zoom === 150;
  $('btn-zoom-out').disabled = zoom === 70;
  updatePan();
}

function showWorkflow(w) {
  active = w;
  const { nodes, connections } = JSON.parse(w.workflowJson);
  // Only export the example. Omit account references, webhook IDs, metadata and run state.
  exportText = JSON.stringify({
    name: w.title,
    nodes: nodes.map(({ credentials, webhookId, ...node }) => node),
    connections, active: false
  }, null, 2).replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, email => /@(g|c)\.us$/i.test(email) ? email : 'recipient@example.com');
  $('viewer-title').textContent = w.title;
  $('viewer-desc').textContent = w.description;
  $('viewer-meta').textContent = w.number + ' / ' + w.category + ' / ' + nodes.length + ' nodes';
  $('copy-status').textContent = '';
  const path = examplePath(nodes, connections);
  const nodeRow = node => {
    const row = element('li');
    const type = node.type.split('.').pop().replace(/([a-z])([A-Z])/g,'$1 $2');
    row.append(element('span', node.name), element('small', type));
    return row;
  };
  $('diagram-label').textContent = path.length ? 'Example path · ' + path.length + ' steps' : 'Nodes';
  flow.replaceChildren(...(path.length ? path : nodes.slice(0, 1)).map(pathStep));
  $('node-list').replaceChildren(...nodes.map(nodeRow));
  $('node-list').scrollTop = 0;
  stage.querySelector('details').open = false;
  stage.hidden = false;
  setZoom(100);
  viewport.scrollLeft = 0;
  for (const card of grid.children) card.setAttribute('aria-pressed', String(card.dataset.id === w.id));
}

function selectWorkflow(w, category) {
  if (location.hash !== '#' + w.id) history.pushState({ category }, '', '#' + w.id);
  showWorkflow(w);
}

function revealViewer() {
  stage.focus({ preventScroll: true });
  stage.scrollIntoView({ block: 'start' });
}

function filterBy(category) {
  for (const b of filters.children) b.setAttribute('aria-pressed', String(b.dataset.category === category));
  const visible = workflows.filter(w => category === 'All' || w.category === category);
  $('total').textContent = visible.length + ' of ' + workflows.length;
  grid.replaceChildren(...visible.map(w => {
    const card = element('button', undefined, 'n8n-card');
    card.type = 'button';
    card.dataset.id = w.id;
    card.setAttribute('aria-controls', stage.id);
    card.setAttribute('aria-pressed', String(w === active));
    const info = element('span', undefined, 'workflow-info');
    info.append(element('strong', w.title), element('span', w.description));
    const meta = element('span', undefined, 'label');
    meta.append(element('span', w.category), element('span', w.nodeCount + ' nodes'));
    card.append(element('span', w.number, 'workflow-number'), info, meta);
    card.insertAdjacentHTML('beforeend', icon('up-right'));
    card.addEventListener('click', () => {
      selectWorkflow(w, category);
      revealViewer();
    });
    return card;
  }));
  if (!visible.includes(active)) {
    selectWorkflow(visible[0], category);
  } else if (category !== (history.state?.category || 'All')) {
    // Keep the filter on this history entry when the selected card stays visible.
    history.replaceState({ category }, '');
  }
}

function restoreSelection() {
  const linked = workflows.find(w => w.id === location.hash.slice(1));
  // Leave ordinary anchors such as the library skip link to the browser.
  if (active && location.hash && !linked) return;
  showWorkflow(linked || preview);
  filterBy(history.state?.category === active.category ? active.category : 'All');
  if (linked) revealViewer();
}

$('btn-copy-workflow').addEventListener('click', async () => {
  const selection = active;
  let success = false;
  try {
    await navigator.clipboard.writeText(exportText);
    success = true;
  } catch {
    if (selection !== active) return;
    const field = element('textarea');
    field.value = exportText;
    field.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    // Keep the site's attribution handler from adding prose to the JSON.
    field.addEventListener('copy', event => event.stopPropagation());
    stage.append(field);
    field.select();
    try { success = document.execCommand('copy'); } catch {}
    field.remove();
    $('btn-copy-workflow').focus({ preventScroll: true });
  }
  if (selection === active) $('copy-status').textContent = success ? 'Copied. Paste into n8n.' : 'Copy unavailable. Use Download instead.';
});

$('btn-download-workflow').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([exportText], { type: 'application/json' }));
  const link = element('a');
  link.href = url;
  link.download = active.id + '.json';
  document.body.append(link);
  link.click();
  link.remove();
  $('copy-status').textContent = 'JSON download requested.';
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
$('btn-zoom-in').addEventListener('click', () => setZoom(zoom + 10));
$('btn-zoom-out').addEventListener('click', () => setZoom(zoom - 10));
$('btn-zoom-reset').addEventListener('click', () => { setZoom(100); viewport.scrollLeft = 0; });
$('path-prev').addEventListener('click', () => movePath(-1));
$('path-next').addEventListener('click', () => movePath(1));
viewport.addEventListener('scroll', updatePan);
new ResizeObserver(updatePan).observe(viewport);

for (const category of ['All', ...new Set(workflows.map(w => w.category))]) {
  const button = element('button', category, 'n8n-filter-btn');
  button.type = 'button';
  button.dataset.category = category;
  const count = category === 'All' ? workflows.length : workflows.filter(w => w.category === category).length;
  const amount = element('span', number(count));
  amount.setAttribute('aria-hidden', 'true');
  button.append(amount);
  button.setAttribute('aria-controls', grid.id);
  button.addEventListener('click', () => filterBy(category));
  filters.append(button);
}
window.addEventListener('hashchange', restoreSelection);
restoreSelection();
