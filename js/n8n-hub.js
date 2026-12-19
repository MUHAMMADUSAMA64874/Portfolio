import { n8nWorkflows } from './workflows-data.js?v=20261220-ai1';
import { icon } from './chrome.js?v=20261220-ai1';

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

const workflows = n8nWorkflows.map(w => {
  const [title, description] = descriptions[w.id.split('-')[0]] || [w.title, w.description];
  return { ...w, title, description };
});
const $ = id => document.getElementById(id);
const stage = $('n8n-viewer-stage');
const filters = $('n8n-filter-bar');
const grid = $('n8n-cards-grid');
const flow = $('n8n-nodes-flow');
const viewport = $('n8n-pipeline-viewport');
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

function setZoom(value) {
  zoom = Math.max(70, Math.min(150, value));
  flow.style.fontSize = zoom + '%';
  $('btn-zoom-reset').textContent = zoom + '%';
  $('btn-zoom-reset').setAttribute('aria-label', zoom + '% — Reset zoom');
  $('btn-zoom-in').disabled = zoom === 150;
  $('btn-zoom-out').disabled = zoom === 70;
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
  $('viewer-meta').textContent = w.category + '  /  ' + nodes.length + ' nodes';
  $('copy-status').textContent = '';
  const path = examplePath(nodes, connections);
  const nodeRow = node => {
    const row = element('li');
    const type = node.type.split('.').pop().replace(/([a-z])([A-Z])/g,'$1 $2');
    row.append(element('span', node.name), element('small', type));
    return row;
  };
  $('diagram-label').textContent = path.length ? 'Example path' : 'Nodes';
  flow.replaceChildren(...(path.length ? path : nodes.slice(0, 1)).map(nodeRow));
  $('node-list').replaceChildren(...nodes.map(nodeRow));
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
    card.append(element('span', w.category + ' / ' + w.nodeCount + ' nodes', 'label'), element('strong', w.title), element('span', w.description));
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
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
$('btn-zoom-in').addEventListener('click', () => setZoom(zoom + 10));
$('btn-zoom-out').addEventListener('click', () => setZoom(zoom - 10));
$('btn-zoom-reset').addEventListener('click', () => { setZoom(100); viewport.scrollLeft = 0; });

for (const category of ['All', ...new Set(workflows.map(w => w.category))]) {
  const button = element('button', category, 'n8n-filter-btn');
  button.type = 'button';
  button.dataset.category = category;
  button.setAttribute('aria-controls', grid.id);
  button.addEventListener('click', () => filterBy(category));
  filters.append(button);
}
window.addEventListener('hashchange', restoreSelection);
restoreSelection();
