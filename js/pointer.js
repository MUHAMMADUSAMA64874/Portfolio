const native = 'input, textarea, select, option, [contenteditable], :disabled, dialog, iframe, video, audio, .print.is-playing, .print.is-dragging';
const interactive = 'a[href], button, summary, label, [role="button"]';

export function initPointer() {
  const root = document.documentElement;
  const media = matchMedia('screen and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = '<span class="cursor-ring"><span class="cursor-label"></span></span><span class="cursor-dot"></span>';
  document.body.append(cursor);
  const ring = cursor.querySelector('.cursor-ring');
  const dot = cursor.querySelector('.cursor-dot');
  const label = cursor.querySelector('.cursor-label');
  let active = false, frame = 0, lastTime = 0;
  let x, y, ringX, ringY;

  // Follow at the original .16 per 60 Hz frame, stopping once the ring settles.
  function follow(now) {
    const amount = 1 - Math.pow(.84, Math.max(0, now - lastTime) / (1000 / 60));
    lastTime = now;
    ringX += (x - ringX) * amount;
    ringY += (y - ringY) * amount;
    if (Math.hypot(x - ringX, y - ringY) < .1) {
      ringX = x;
      ringY = y;
      frame = 0;
    } else {
      frame = requestAnimationFrame(follow);
    }
    ring.style.translate = `${ringX}px ${ringY}px`;
  }

  function hide() {
    if (!active) return;
    active = false;
    root.classList.remove('has-cursor');
    cursor.className = 'cursor';
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function update(event) {
    const target = event.target;
    if (!media.matches || event.pointerType !== 'mouse' || document.hidden ||
        !(target instanceof Element) || target.closest(native)) return hide();

    x = event.clientX;
    y = event.clientY;
    const text = target.closest('.cover, .cert img') ? 'View'
      : target.closest('.record img') ? 'Open'
      : target.closest('#copy-email') ? 'Copy' : '';
    if (text !== label.textContent) label.textContent = text;
    cursor.classList.toggle('hover', !text && !!target.closest(interactive));
    cursor.classList.toggle('label', !!text);
    cursor.classList.toggle('copy', text === 'Copy');
    cursor.classList.toggle('down', !!(event.buttons & 1));
    dot.style.translate = `${x}px ${y}px`;
    if (!active) {
      // Place both parts before hiding the native pointer, including on re-entry.
      ringX = x;
      ringY = y;
      ring.style.translate = dot.style.translate;
      root.classList.add('has-cursor');
      active = true;
    } else if (!frame && (ringX !== x || ringY !== y)) {
      lastTime = performance.now();
      frame = requestAnimationFrame(follow);
    }
  }

  document.addEventListener('pointermove', update, { passive: true });
  // Scrolling can put a new element beneath a stationary mouse.
  document.addEventListener('pointerover', event => { if (active) update(event); });
  document.addEventListener('pointerdown', event => { if (active) update(event); });
  document.addEventListener('pointerup', () => cursor.classList.remove('down'));
  for (const type of ['pointerleave', 'pointercancel', 'dragstart', 'keydown', 'visibilitychange']) {
    document.addEventListener(type, hide);
  }
  window.addEventListener('blur', hide);
  window.addEventListener('pagehide', hide);
  media.addEventListener('change', () => { if (!media.matches) hide(); });
  // A modal is in the browser's top layer, above any fixed-position cursor.
  const observer = new MutationObserver(hide);
  for (const dialog of document.querySelectorAll('dialog')) {
    observer.observe(dialog, { attributeFilter: ['open'] });
  }
}
