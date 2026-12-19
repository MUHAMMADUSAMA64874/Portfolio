import { initPointer } from './pointer.js?v=20261220-ai1';

// Shared header. The home page has static navigation for first paint and no-JS visitors.
export const icon = name => `<svg aria-hidden="true"><use href="./assets/icons.svg?v=mu3#${name}"/></svg>`;

export function initChrome({ current = 'home', forceTheme } = {}) {
  initPointer();
  const root = document.documentElement;
  if (current !== 'home') {
    const links = [
      ['ai','./index.html#ai','Applied AI'], ['work','./index.html#work','Work'], ['automation','./n8n-hub.html','Workflows'],
      ['archive','./index.html#archive','Archive'], ['profile','./profile.html','Profile'], ['cv','./cv.html','CV']
    ];
    document.querySelector('main').insertAdjacentHTML('beforebegin', `<header class="nav" id="nav"><div class="nav-inner">
      <a class="logo" href="./index.html" aria-label="Muhammad Usama, home">${icon('mark')}</a>
      <nav id="menu" aria-label="Main">${links.map(([key,href,text]) =>
        `<a href="${href}" ${current === key ? 'aria-current="page"' : ''}>${text}</a>`).join('')}</nav>
      <div class="nav-actions">
        <button type="button" class="icon-btn theme" aria-label="Switch theme" ${forceTheme ? 'hidden' : ''}>
          <svg aria-hidden="true"><use class="moon" href="./assets/icons.svg?v=ai1#moon"/><use class="sun" href="./assets/icons.svg?v=ai1#sun"/></svg>
        </button>
        <a class="talk" href="./index.html#contact">Get in touch ${icon('up-right')}</a>
        <button type="button" class="icon-btn menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
      </div></div></header>`);
  }
  const nav = document.querySelector('#nav');
  const toggle = nav.querySelector('.theme');
  const menuButton = nav.querySelector('.menu-btn');
  if (forceTheme) root.dataset.theme = forceTheme;
  function updateTheme() {
    toggle.setAttribute('aria-label', 'Switch to ' + (root.dataset.theme === 'dark' ? 'light' : 'dark') + ' mode');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim());
  }
  updateTheme();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch {}
    updateTheme();
  });
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) nav.querySelector('nav a').focus();
  }
  menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('click', event => {
    if (nav.classList.contains('open') && (!nav.contains(event.target) || event.target.closest('a'))) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menuButton.focus();
    }
  });
  nav.addEventListener('focusout', event => {
    if (nav.classList.contains('open') && event.relatedTarget && !nav.contains(event.relatedTarget)) setMenu(false);
  });
  matchMedia('(max-width:820px)').addEventListener('change', () => setMenu(false));
}
