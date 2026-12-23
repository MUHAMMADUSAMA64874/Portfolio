// Run with node --test scripts/test-portfolio.mjs before publishing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { projects, certifications } from '../js/data.js';
import { cases } from '../js/cases.js';
import { bookingPath } from '../js/booking-example.js';
import { n8nWorkflows } from '../js/workflows-data.js';

const site = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file,site),'utf8');
test('Each featured link has a case, a project and supporting screenshots', () => {
  const casesOnPage = new Set([...read('index.html').matchAll(/href="#project-([\w-]+)"/g)].map(m=>m[1]));
  assert.deepEqual(casesOnPage, new Set(Object.keys(cases)));
  for (const id of casesOnPage) {
    const entry = projects.find(p=>p.id===id);
    assert.ok(entry?.image && existsSync(new URL(entry.image,site)), id);
    assert.ok(cases[id].length >= 2);
  }
});
test('Seercon leads Selected work and the archive with both workshop views', () => {
  const [first] = projects;
  assert.equal(first.id, 'seercon');
  assert.equal(first.featured, true);
  assert.equal(first.status, 'live');
  assert.equal(first.link, 'http://seercon.com/');
  assert.equal(first.secondaryLink?.url, first.link + 'services/#industrial-steelwork');
  const card = read('index.html').split('id="featured">')[1].split('</article>')[0];
  assert.ok(card.includes('href="#project-seercon"'));
  for (const url of [first.link, first.secondaryLink.url]) assert.ok(card.includes('href="' + url + '"'));
  assert.notEqual(first.image, first.gallery[0].src);
  for (const src of [first.image, first.gallery[0].src]) {
    assert.ok(card.includes('src="./' + src + '"') && existsSync(new URL(src,site)), src);
  }
});
test('Project links match public availability', () => {
  for (const p of projects) {
    // Seercon's public TLS certificate is untrusted. Keep this exception limited to its exact URL.
    if (p.status === 'live' && p.id !== 'seercon') {
      assert.match(p.link, /^https:\/\//, p.id);
      if (p.secondaryLink) assert.match(p.secondaryLink.url, /^https:\/\//, p.id);
    }
    if (['preview','down'].includes(p.status)) assert.ok(!p.link,p.id);
    if (p.link?.startsWith('./')) assert.ok(existsSync(new URL(p.link,site)),p.id);
  }
});
test('Public pages and certificates use shipped assets', () => {
  for (const file of ['index.html','profile.html','cv.html','n8n-hub.html','404.html']) {
    for (const [,href] of read(file).matchAll(/(?:href|src|content)="((?:\.\/|(?:https:\/\/muhammadusama64874.github.io)?\/Portfolio\/)[^"]*)"/g)) {
      const path = href.replace(/^(https:\/\/muhammadusama64874.github.io)?\/Portfolio\//,'./').split(/[?#]/)[0];
      assert.ok(existsSync(new URL(path,site)),file+' '+path);
    }
  }
  for (const c of certifications) {
    assert.ok(existsSync(new URL(c.thumb,site)) && existsSync(new URL(c.image,site)),c.title);
    assert.match(c.url,/^https:\/\//);
  }
});
test('Public pages ship matching Open Graph and X cards without JavaScript', () => {
  const base = 'https://muhammadusama64874.github.io/Portfolio/';
  const titles = new Set();
  for (const file of ['index.html','profile.html','cv.html','n8n-hub.html']) {
    const head = read(file).split('</head>')[0];
    const url = file === 'index.html' ? base : base + file;
    assert.ok(head.includes('<link rel="canonical" href="' + url + '">'),file);
    const tags = new Map();
    for (const [,key,value] of head.matchAll(/<meta (?:property|name)="((?:og|twitter):[^"]+)" content="([^"]*)"/g)) {
      assert.ok(!tags.has(key) && value.trim(),file+' '+key);
      tags.set(key,value);
    }
    assert.equal(tags.get('og:url'),url);
    assert.ok(tags.has('og:type') && tags.has('og:site_name'),file);
    assert.equal(tags.get('twitter:card'),'summary_large_image');
    for (const field of ['title','description','image','image:alt']) {
      assert.ok(tags.has('og:'+field),file+' '+field);
      assert.equal(tags.get('twitter:'+field),tags.get('og:'+field),file+' '+field);
    }
    titles.add(tags.get('og:title'));
    const image = tags.get('og:image');
    assert.ok(image.startsWith(base+'assets/images/'),file);
    const png = readFileSync(new URL(image.slice(base.length),site));
    assert.equal(tags.get('og:image:type'),'image/png');
    assert.equal(tags.get('og:image:width'),String(png.readUInt32BE(16)));
    assert.equal(tags.get('og:image:height'),String(png.readUInt32BE(20)));
  }
  assert.equal(titles.size,4);
});
test('An open intake allows enrolment. The fifth pending request triggers an alert', () => {
  assert.equal(bookingPath(2,0)[1],'Enrolment form');
  assert.equal(bookingPath(0,1)[1],'Waitlist form');
  assert.doesNotMatch(bookingPath(0,3)[2],/alert/);
  assert.match(bookingPath(0,4)[2],/alert/);
});
test('The workflow library and published counts agree', () => {
  assert.ok(read('index.html').includes('Explore '+n8nWorkflows.length+' workflows'));
  for (const item of n8nWorkflows) assert.equal(JSON.parse(item.workflowJson).nodes.length,item.nodeCount);
});

test('Workflow templates do not point to a personal folder or a real WhatsApp number', () => {
  for (const workflow of n8nWorkflows) {
    const content = JSON.stringify(JSON.parse(workflow.workflowJson).nodes.map(n=>n.parameters));
    assert.doesNotMatch(content, /[a-z]:\\+Users\\+|\d{7,}@(g|c)\.us|@\d{7,}/i,workflow.id);
  }
});
test('The home page ships its own motion modules, static cover and controls', () => {
  const html = read('index.html');
  assert.match(html,/class="motion-toggle"[^>]*hidden/);
  assert.match(html,/assets\/images\/kinetic\.webp/);
  for (const file of ['motion.js','kinetic.js','licenses.txt']) {
    assert.ok(existsSync(new URL('js/dist/'+file,site)),file);
  }
  assert.ok(read('js/dist/motion.js').includes('./kinetic.js'));
});

test('CV and portfolio point to the actual AI projects and workflow examples', () => {
  for (const path of ['index.html','profile.html','cv.html']) {
    const page = read(path);
    assert.ok(page.includes('AI Engineer'),path);
    for (const id of ['vector-database-b03d8a39','document-analysis']) {
      assert.ok(page.includes('n8n-hub.html#'+id) && n8nWorkflows.some(w=>w.id===id),path+' '+id);
    }
    for (const [,id] of page.matchAll(/#project-([\w-]+)"/g)) assert.ok(projects.some(p=>p.id===id),id);
  }
  for (const action of ['idle','punch','flip','combo','cheer','walk','run']) {
    assert.ok(existsSync(new URL('assets/mouse/'+action+'.webp',site)),action);
  }
});

test('Shared workflow authentication headers use expressions or placeholders', () => {
  for(const w of n8nWorkflows) {
    for(const n of JSON.parse(w.workflowJson).nodes) {
      for(const h of n.parameters?.headerParameters?.parameters || []) {
        if(!/^(authorization|x-api-key)$/i.test(h.name)) continue;
        assert.ok(/^(?:(?:Basic|Bearer) )?YOUR_[A-Z0-9_]+$|\{\{/.test(h.value),w.id+' has a literal credential header');
      }
    }
  }
});

test('Home, profile and CV link each merged contribution to the upstream pull request', () => {
  const expected = [
    'https://github.com/devlikeapro/waha/pull/2425',
    'https://github.com/miqdadbadjuber/anti-slop/pull/83',
    'https://github.com/miqdadbadjuber/anti-slop/pull/87'
  ];
  for (const file of ['index.html', 'profile.html', 'cv.html']) {
    const section = read(file).split('id="open-source"')[1]?.split('</section>')[0];
    assert.ok(section?.includes('Open Source Contributor'), file);
    const urls = [...section.matchAll(/href="(https:\/\/github\.com\/[^"]+\/pull\/\d+)"/g)].map(m => m[1]);
    assert.deepEqual(urls.sort(), expected, file);
  }
});
