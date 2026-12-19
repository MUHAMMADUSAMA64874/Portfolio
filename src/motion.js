import { animateMini as animate, inView, stagger } from 'motion';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const panel = document.querySelector('.print');
const toggle = document.querySelector('.motion-toggle');
const canvas = panel.querySelector('canvas');
const ease = [.2,.78,.2,1];
let paused = reduced.matches || !!navigator.connection?.saveData;
let visible = false;
let effect = null;
let loading = false;
let failed = false;
let frame = 0;
let lastTime = 0;
let time = 0;
let spin = 0;
let velocity = 0;
let drag = null;
let x = 0, y = 0, aimX = 0, aimY = 0;
let dark = document.documentElement.dataset.theme === 'dark';

function draw() {
  effect.draw(time,x,y,spin,dark);
}

function tick(now) {
  frame = requestAnimationFrame(tick);
  // Keep the portrait inexpensive even on high-refresh screens.
  if (lastTime && now - lastTime < 1000/30 - .75) return;
  const dt = lastTime ? Math.min((now-lastTime)/1000,.075) : 0;
  lastTime = now;
  const response = 1 - Math.exp(-6*dt);
  x += (aimX-x)*response;
  y += (aimY-y)*response;
  if (!drag) {
    time += dt;
    spin += velocity * dt;
    velocity *= Math.exp(-3.2*dt);
  }
  draw();
}

function fallback() {
  failed = true;
  cancelAnimationFrame(frame);
  frame = 0;
  toggle.hidden = true;
  panel.classList.remove('is-live','is-playing','is-dragging');
  effect?.dispose();
  effect = null;
}

async function loadScene() {
  loading = true;
  try {
    const context = canvas.getContext('webgl2', {alpha:true, antialias:true, powerPreference:'low-power'});
    if (!context) return fallback();
    const { createSculpture } = await import('./kinetic.js');
    if (failed) return;
    effect = createSculpture(canvas,context);
    effect.resize();
    draw();
    panel.classList.add('is-live');
    toggle.hidden = false;
    sync();
  } catch {
    // The still is a render of this same scene. It also works without JS.
    fallback();
  } finally {
    loading = false;
  }
}

function sync() {
  if (failed) return;
  const playing = !paused && visible && !document.hidden && !document.querySelector('dialog[open]');
  if (!effect) {
    if (playing && !loading) loadScene();
    return;
  }
  toggle.setAttribute('aria-label',paused?'Play animation':'Pause animation');
  toggle.title = paused ? 'Play animation' : 'Pause animation';
  panel.classList.toggle('is-playing',!paused);
  if (playing && !frame) {
    lastTime = 0;
    frame = requestAnimationFrame(tick);
  } else if (!playing && frame) {
    cancelAnimationFrame(frame);
    frame = 0;
  }
}

new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  sync();
}).observe(panel);

new ResizeObserver(() => {
  if (effect) { effect.resize(); draw(); }
}).observe(panel);

new MutationObserver(() => {
  dark = document.documentElement.dataset.theme === 'dark';
  if (effect) draw();
}).observe(document.documentElement, { attributes:true, attributeFilter:['data-theme'] });

document.addEventListener('visibilitychange',sync);
for (const dialog of document.querySelectorAll('dialog')) {
  new MutationObserver(sync).observe(dialog, {attributes:true, attributeFilter:['open']});
}
canvas.addEventListener('webglcontextlost',fallback);
toggle.addEventListener('click', () => { paused = !paused; sync(); });
reduced.addEventListener('change', () => {
  paused = reduced.matches;
  sync();
});

panel.addEventListener('pointerdown',e => {
  if (!frame || drag || e.target.closest('button') || !e.isPrimary || e.button !== 0) return;
  panel.setPointerCapture(e.pointerId);
  panel.classList.add('is-dragging');
  drag = {start:e.clientX, t:e.timeStamp};
  velocity = 0;
});
panel.addEventListener('pointermove',e => {
  if (!frame || !e.isPrimary || (e.pointerType==='touch' && !drag)) return;
  const box = panel.getBoundingClientRect();
  aimX = Math.max(-1,Math.min(1,(e.clientX-box.left)*2/box.width-1));
  aimY = Math.max(-1,Math.min(1,(e.clientY-box.top)*2/box.height-1));
  if (drag) {
    const step = (e.clientX-drag.start)*4/box.width;
    spin += step;
    velocity = Math.max(-4,Math.min(4,step*1000/Math.max(8,e.timeStamp-drag.t)));
    drag = {start:e.clientX,t:e.timeStamp};
  }
});
panel.addEventListener('lostpointercapture',e => {
  if (drag && e.timeStamp-drag.t>100) velocity=0;
  drag = null;
  panel.classList.remove('is-dragging');
  aimX = aimY = 0;
});
panel.addEventListener('pointerleave',()=> { aimX = aimY = 0; });

// Start from the real, visible content. No opacity classes are required for
// initial paint, fragment navigation, printing or a failed animation import.
if (!reduced.matches && 'animate' in Element.prototype) {
  if (!location.hash && window.scrollY < 20 && performance.now() < 1500) {
    animate('.name-line', {transform:['translateY(98%) rotate(3deg)','none']},
      {duration:.68,delay:stagger(.085),ease});
    animate('.intro .period', {transform:['scale(0)','scale(1.22)','scale(1)']},
      {duration:.38,delay:.49,ease:'easeOut'});
    animate('.intro .role, .intro .pitch, .intro .actions', {
      opacity:[.12,1],transform:['translateY(14px)','none']
    }, {duration:.56,delay:stagger(.07,{startDelay:.13}),ease});
  }
  inView('.section-top, .case, .job, .story, .skill, .contact-grid',el=>{
    if (reduced.matches || el.getBoundingClientRect().top < 50) return;
    const turn = el.querySelector('h2 > svg');
    if (turn) animate(turn,{transform:['rotate(-115deg) scale(.65)','none']},{duration:.82,ease});
    animate(el,{opacity:[.45,1],transform:['translateY(21px)','none']},
      {duration:.55, delay:el.matches('.case:nth-child(even)') && innerWidth>760 ? .065 : 0, ease});
  },{margin:'0px 0px -2% 0px'});
  for (const cover of document.querySelectorAll('.cover')) {
    cover.addEventListener('pointermove', e=>{
      if (e.pointerType==='touch' || reduced.matches) return;
      const rect=cover.getBoundingClientRect();
      const clamp=(n,max)=>Math.max(44,Math.min(max-44,n));
      cover.style.setProperty('--pos-x',clamp(e.clientX-rect.left,rect.width)+'px');
      cover.style.setProperty('--pos-y',clamp(e.clientY-rect.top,rect.height)+'px');
    });
  }
}
