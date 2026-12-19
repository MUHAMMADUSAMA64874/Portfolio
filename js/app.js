import { initChrome, icon } from './chrome.js?v=mu3';
import { meta, projects, categories, categoryShort, statusMeta } from './data.js?v=20261220-seercon';
import { mountBookingExample } from './booking-example.js?v=20261220';
import { cases } from './cases.js?v=20261220-seercon';
import { renderProfileSections, esc } from './profile-sections.js?v=mu4';

import { initPlate } from './ai-plate.js?v=mu3';
import { initMouseGuide } from './mouse.js?v=mu3';

const $ = selector => document.querySelector(selector);
initChrome();
renderProfileSections();
initMouseGuide();
initPlate();
$('#year').textContent = new Date().getFullYear();
// Match the fixed menu to the section crossing the reading line.
const menuLinks = [...document.querySelectorAll('#menu a[href^="#"]')];
const activeSections = new Set();
function updateMenu(entries) {
  for (const {target, isIntersecting} of entries) {
    if (isIntersecting) activeSections.add(target.id);
    else activeSections.delete(target.id);
  }
  const active = menuLinks.find(link => activeSections.has(link.hash.slice(1)));
  for (const link of menuLinks) {
    if (link === active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
let watchSection;
function trackPosition() {
  watchSection?.disconnect();
  activeSections.clear();
  const line = Math.min(innerHeight - 2, document.getElementById('nav').offsetHeight + 30);
  watchSection = new IntersectionObserver(updateMenu, {
    rootMargin: '-' + line + 'px 0px -' + (innerHeight - line - 2) + 'px 0px'
  });
  for (const link of menuLinks) watchSection.observe(document.getElementById(link.hash.slice(1)));
}
trackPosition();
window.addEventListener('resize',trackPosition);

const localTime = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit' });
const refreshClock = () => { $('#clock').textContent = localTime.format(new Date()) + ' PKT'; };
refreshClock();
setInterval(refreshClock, 10000);

$('.total').textContent = '(' + projects.length + ')';
document.querySelectorAll('.case-links a').forEach(link => {
  link.insertAdjacentHTML('beforeend', icon(link.hash.startsWith('#project-') ? 'next' : 'up-right'));
});
$('#socials').innerHTML = [['LinkedIn',meta.linkedin], ['GitHub',meta.github], ['WhatsApp',meta.whatsapp]]
  .map(([label,url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${label} ${icon('up-right')}</a>`).join('');
let copyTimeout;
$('#copy-email').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(meta.email);
    $('#copy-result').textContent = 'Email copied';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents($('.email-row a'));
    selection.removeAllRanges();
    selection.addRange(range);
    $('#copy-result').textContent = 'Email selected. Use your device’s copy command.';
  }
  clearTimeout(copyTimeout);
  copyTimeout = setTimeout(() => { $('#copy-result').textContent = ''; }, 3500);
});

// Only load a page of thumbnails at a time. A linked case can always be opened directly.
const ordered = [...projects].sort((a,b) => Number(!!b.featured) - Number(!!a.featured));
const pageSize = 9;
let category = '', limit = pageSize, matching = [];
const search = $('#search'), status = $('#status'), grid = $('#archive-grid');
const thumb = p => p.thumb || 'assets/images/thumbs/' + p.image.split('/').pop().replace(/\.[^.]+$/, '.webp');
const statusName = p => statusMeta[p.status].label;
const byCategory = $('#categories');
byCategory.innerHTML = ['', ...categories].map(value =>
  `<button type="button" data-cat="${esc(value)}">${esc(categoryShort[value] || 'All')}</button>`).join('');
for (const [key,definition] of Object.entries(statusMeta)) {
  if (projects.some(p => p.status === key)) status.add(new Option(definition.label,key));
}
function renderArchive() {
  const term = search.value.trim().toLowerCase();
  // Count the choices for this category and search before filtering by status.
  const candidates = ordered.filter(p => (!category || p.category === category)
    && [p.title, p.category, p.role, p.summary, p.subtitle, ...p.tech].join(' ').toLowerCase().includes(term));
  const totals = new Map();
  for (const p of candidates) totals.set(p.status, (totals.get(p.status) || 0) + 1);
  for (const option of status.options) {
    option.dataset.count = option.value ? totals.get(option.value) || 0 : candidates.length;
  }
  matching = status.value ? candidates.filter(p => p.status === status.value) : candidates;
  for (const button of byCategory.children) button.setAttribute('aria-pressed', button.dataset.cat === category);
  const shown = matching.slice(0,limit);
  $('#count').textContent = matching.length ? `Showing ${shown.length} of ${matching.length} · Status at last check` : 'No matching projects. Try another term or filter.';
  $('#reset').hidden = !(category || term || status.value);
  grid.innerHTML = shown.map((p,index) => `<a class="record" href="#project-${esc(p.id)}" aria-haspopup="dialog">
    <span class="record-index" aria-hidden="true">${String(index+1).padStart(2,'0')}</span>
    <img src="${esc(thumb(p))}" alt="" width="800" height="520" loading="lazy">
    <strong>${esc(p.title)}</strong><span class="record-tech">${esc(p.tech.slice(0,2).join(' / '))}</span>
    <small data-state="${esc(p.status)}">${esc(statusName(p))}</small>${icon('next')}</a>`).join('');
  $('#more').hidden = limit >= matching.length;
}
function filter() { limit = pageSize; renderArchive(); }
byCategory.addEventListener('click', e => {
  const button = e.target.closest('button');
  if (button) { category = button.dataset.cat; filter(); }
});
status.addEventListener('change', filter);
search.addEventListener('input', filter);
$('#reset').addEventListener('click', () => {
  category = search.value = status.value = '';
  filter();
  search.focus();
});
$('#more').addEventListener('click', () => {
  const firstNew = limit;
  limit += pageSize;
  renderArchive();
  grid.children[firstNew]?.focus();
});
document.addEventListener('keydown', e => {
  if (e.key !== '/' || e.metaKey || e.altKey || e.ctrlKey || e.target.matches('input,textarea,select,[contenteditable]') || $('dialog[open]')) return;
  e.preventDefault();
  search.focus();
});
renderArchive();

const dialog = $('#project');
const prefix = '#project-';
const byId = new Map(ordered.map(project => [project.id,project]));
const curated = [...new Set([...document.querySelectorAll('#featured a[href^="#project-"], .ai-list a[href^="#project-"]')]
  .map(link => byId.get(link.hash.slice(prefix.length))))].filter(Boolean);
let list = ordered, index = 0, shots = [];
function renderProject(project) {
  index = list.indexOf(project);
  if (index < 0) { list = ordered; index = list.indexOf(project); }
  const sections = cases[project.id];
  const story = sections ? sections.map(([heading, text]) => `<h3>${esc(heading)}</h3><p>${esc(text)}</p>`).join('') :
    project.highlights?.length ? `<ul>${project.highlights.map(line => '<li>'+esc(line)+'</li>').join('')}</ul>` : '';
  shots = [{src:project.image,caption:project.imageCaption || 'Overview'}, ...(project.gallery || [])];
  const gallery = shots.length > 1 ? `<div class="shots" role="group" aria-label="Project images">${shots.map((s,i) =>
    `<button type="button" data-index="${i}" aria-pressed="${i===0}">${esc(s.caption)}</button>`).join('')}</div>` : '';
  const link = project.link && project.status !== 'down' ? `<a class="button primary" href="${esc(project.link)}" target="_blank" rel="noopener">${esc(project.linkLabel || 'Open project')} ${icon('up-right')}</a>` : '';
  const secondary = project.secondaryLink;
  const other = secondary ? `<a class="text-link" target="_blank" rel="noopener noreferrer" href="${esc(secondary.url)}">${esc(secondary.label)} ${icon('up-right')}</a>` : '';
  const check = ['live','staging','down','preview'].includes(project.status) ? ' · Last check ' + (project.verified || meta.lastAudit) : '';
  $('#position').textContent = (index + 1) + ' / ' + list.length;
  dialog.querySelectorAll('.prev,.next').forEach(btn => { btn.hidden = list.length < 2; });
  $('#project-content').innerHTML = `<div class="details-body">
    <p class="eyebrow">${esc(project.role || project.category)}</p>
    <h2 id="project-title" aria-live="polite">${esc(project.title)}</h2>
    <p class="summary">${esc(project.summary)}</p>
    <div class="tags">${project.tech.map(item => '<span>'+esc(item)+'</span>').join('')}</div>
    <span class="stamp">${esc(statusName(project) + check + (project.statusNote ? ' · ' + project.statusNote : ''))}</span>
    ${link ? '<div class="actions">'+link+other+'</div>' : ''}
    ${project.id === 'chef-academy' ? '<div class="booking-example"></div>' : ''}
    <figure class="gallery"><img src="${esc(project.image)}" alt="${esc(project.title)} preview"></figure>
    ${gallery}${story}
  </div>`;
  if (project.id === 'chef-academy') mountBookingExample($('.booking-example'));
  if (!dialog.open) dialog.showModal();
  // A keyboard step can replace the previously focused gallery/demo button.
  if (!dialog.contains(document.activeElement)) dialog.querySelector('.close').focus({preventScroll:true});
  dialog.scrollTop = 0;
}
function syncHash() {
  const project = location.hash.startsWith(prefix) && byId.get(location.hash.slice(prefix.length));
  if (project) renderProject(project);
  else if (dialog.open) dialog.close();
}
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#project-"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const project = byId.get(link.hash.slice(prefix.length));
  if (!project) return;
  event.preventDefault();
  list = link.closest('#archive-grid') ? matching : curated;
  history.pushState({projectView:true}, '', link.hash);
  renderProject(project);
});
function closeProject() {
  if (history.state?.projectView) history.back();
  else {
    history.replaceState(null, '', location.pathname + location.search);
    dialog.close();
  }
}
function step(delta) {
  const project = list[(index + delta + list.length) % list.length];
  history.replaceState(history.state, '', prefix + project.id);
  renderProject(project);
}
dialog.addEventListener('cancel', e => { e.preventDefault(); closeProject(); });
dialog.addEventListener('click', e => {
  const target = e.target.closest('button');
  if (target?.matches('.close') || e.target === dialog) closeProject();
  else if (target?.matches('.prev')) step(-1);
  else if (target?.matches('.next')) step(1);
  else if (target?.matches('[data-index]')) {
    const shot = shots[Number(target.dataset.index)];
    $('.gallery img').src = shot.src;
    $('.gallery img').alt = shot.caption;
    dialog.querySelectorAll('.shots button').forEach(btn => btn.setAttribute('aria-pressed',btn === target));
  }
});
dialog.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
});
window.addEventListener('hashchange',syncHash);
syncHash();
