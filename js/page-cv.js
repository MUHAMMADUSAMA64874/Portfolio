import { initChrome } from './chrome.js?v=mu3';
initChrome({ current: 'cv' });
document.getElementById('print-cv')?.addEventListener('click', () => window.print());
