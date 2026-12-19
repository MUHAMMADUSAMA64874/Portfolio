import { initChrome } from './chrome.js?v=mu3';
initChrome({ current: 'automation' });

const loading = document.querySelector('#hub-loading');
loading.hidden = false;
document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('#n8n-viewer-stage').hidden) {
    loading.textContent = 'The workflow library could not load. Reload this page to try again.';
  } else {
    loading.hidden = true;
  }
});
