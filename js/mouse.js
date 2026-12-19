// Usama's original boxing mouse. Each strip has transparent 160 x 216 cells.
// Keep it on the hero baseline so it never floats over forms or project cards.
const strips = { idle:8, walk:20, run:16, punch:14, combo:15, flip:15, cheer:20 };
const tours = [
  ['flip', 'See how I search a PDF', './n8n-hub.html#vector-database-b03d8a39'],
  ['punch', 'Inspect my retry logic', './n8n-hub.html#document-analysis'],
  ['combo', 'Try the booking rules', '#project-chef-academy'],
  ['cheer', 'Explore all 16 workflows', './n8n-hub.html']
];

export function initMouseGuide() {
  const track = document.querySelector('.guide-track');
  if (!track) return;
  track.innerHTML = `<button class="guide" type="button" aria-expanded="false"
    title="Click for a project tip" aria-label="Mouse guide, show a project" aria-controls="guide-tip"><span aria-hidden="true"></span></button>
    <div id="guide-tip" hidden><a href="#work"></a><button type="button" aria-label="Close guide tip">×</button></div>`;
  const button = track.querySelector('.guide');
  const sprite = button.firstElementChild;
  const tip = track.querySelector('#guide-tip');
  const link = tip.querySelector('a');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, last = scrollY, stop, active = false, tick, playback;
  function play(action) {
    if (reduced.matches) action = 'idle';
    if (sprite.dataset.action === action) return;
    sprite.dataset.action = action;
    sprite.style.setProperty('--frames', strips[action]);
    sprite.style.backgroundImage = 'url("./assets/mouse/' + action + '.webp")';
    playback?.cancel();
    if (reduced.matches || !sprite.animate) return;
    const walking = action === 'run' || action === 'walk';
    const count = strips[action];
    playback = sprite.animate({
      backgroundPositionX: ['0%', (100 * count / (count - 1)) + '%']
    }, {
      easing: 'steps(' + count + ', end)',
      duration: 1000 * count / (action === 'idle' ? 8 : 17),
      iterations: walking ? Infinity : 1
    });
    if (action !== 'idle') playback.onfinish = () => play('idle');
  }
  button.addEventListener('pointerenter', () => {
    if (!reduced.matches && tip.hidden) {
      const next = new Image();
      next.src = './assets/mouse/' + tours[index % tours.length][0] + '.webp';
      play('cheer');
    }
  });
  function close() {
    tip.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    play('idle');
  }
  button.addEventListener('click', () => {
    clearTimeout(stop);
    const [action, title, href] = tours[index++ % tours.length];
    link.textContent = title + ' ↗';
    link.href = href;
    tip.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    play(action);
  });
  tip.querySelector('button').addEventListener('click', () => { close(); button.focus(); });
  link.addEventListener('click', close);
  document.addEventListener('pointerdown', e => { if (!tip.hidden && !track.contains(e.target)) close(); });
  track.addEventListener('focusout', e => { if (!track.contains(e.relatedTarget)) close(); });
  track.addEventListener('keydown', e => {
    if (e.key === 'Escape') { close(); button.focus(); }
  });
  function move() {
    tick = 0;
    if (!active || reduced.matches || !tip.hidden || button.matches(':hover,:focus-visible')) return;
    const dy = scrollY - last;
    last = scrollY;
    const distance = Math.min(scrollY / track.parentNode.offsetHeight, 1);
    // The byline now contains a location and clock. Keep the path between them and the social links.
    track.style.left = (44 + 8 * distance) + '%';
    if (!dy) return;
    sprite.style.scale = dy > 0 ? '-1 1' : '1 1';
    play(Math.abs(dy) > 24 ? 'run' : 'walk');
    clearTimeout(stop);
    stop = setTimeout(() => play('idle'), 280);
  }
  new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    if (active) move();
  }).observe(track);
  window.addEventListener('scroll', () => {
    if (active && !tick) tick = requestAnimationFrame(move);
  }, {passive:true});
  reduced.addEventListener('change', () => {
    sprite.dataset.action = '';
    play('idle');
  });
  play('idle');
}
