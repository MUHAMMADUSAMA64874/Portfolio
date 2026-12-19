import { initChrome } from './chrome.js?v=20261220';
initChrome({ current: 'cv' });
document.getElementById('print-cv')?.addEventListener('click', () => window.print());
