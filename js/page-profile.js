import { initChrome } from './chrome.js?v=mu3';
import { renderProfileSections } from './profile-sections.js?v=mu3';
initChrome({ current: 'profile' });
renderProfileSections();
