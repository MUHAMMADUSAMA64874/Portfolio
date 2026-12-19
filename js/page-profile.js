import { initChrome } from './chrome.js?v=20261220';
import { renderProfileSections } from './profile-sections.js?v=20261220';
initChrome({current:'profile'});
renderProfileSections();
