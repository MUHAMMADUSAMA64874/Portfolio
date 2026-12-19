import { experience, certifications } from './data.js?v=20261220-seercon';

export const esc = text => String(text ?? '').replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const skills = [
  ['Applied AI', 'RAG, vector search, Gemini, Claude, Llama 3.2, Ollama'],
  ['Vision', 'CameraX, MediaPipe, TensorFlow Lite'],
  ['Front end', 'React, JavaScript, HTML, CSS, Vite'],
  ['Back end', 'PHP, Laravel, Node.js, Python, REST APIs'],
  ['Data', 'MySQL, PostgreSQL, MongoDB, Supabase, Firebase'],
  ['Commerce', 'Shopify, Liquid, WordPress, WooCommerce, Stripe'],
  ['Automation', 'n8n, Make.com, webhooks, OpenAI, Google APIs']
];

export function renderProfileSections() {
  const byId = id => document.getElementById(id);
  byId('timeline').innerHTML = experience.map(job => `<article class="job">
    <div class="company">${esc(job.company)}<small>${esc(job.period)}</small></div>
    <h3>${esc(job.role)}</h3><p>${esc(job.description)}</p>
  </article>`).join('');
  byId('skills').innerHTML = skills.map(([group,tech]) =>
    `<div class="skill"><h3>${esc(group)}</h3><p>${esc(tech)}</p></div>`).join('');

  const certs = [...certifications].sort((a,b) => b.date.localeCompare(a.date));
  byId('cert-count').textContent = '(' + certs.length + ')';
  byId('certs').innerHTML = certs.map((cert,index) =>
    `<button type="button" class="cert" data-cert="${index}" aria-haspopup="dialog">
      <img loading="lazy" width="640" height="450" src="${esc(cert.thumb)}" alt="">${esc(cert.title)}<small>${esc(cert.issuer)}</small>
    </button>`).join('');
  const dialog = byId('certificate');
  byId('certs').addEventListener('click', event => {
    const btn = event.target.closest('[data-cert]');
    if (!btn) return;
    const cert = certs[Number(btn.dataset.cert)];
    const image = dialog.querySelector('img');
    image.src = cert.image;
    image.alt = cert.title + ', ' + cert.issuer;
    dialog.querySelector('a').href = cert.url;
    dialog.showModal();
  });
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  const revealCertificates = () => {
    if (location.hash === '#certifications') byId('certifications').open = true;
  };
  revealCertificates();
  window.addEventListener('hashchange',revealCertificates);
}
