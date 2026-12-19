// Default to paper. Respect an explicit choice across every portfolio page.
try {
  const theme = localStorage.getItem('portfolio-theme');
  document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light';
} catch { document.documentElement.dataset.theme = 'light'; }

// Only the front cover gets an entrance. Project links and history stay instant.
if (document.documentElement.hasAttribute('data-cover')) {
  const root = document.documentElement;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const back = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  if (!location.hash && !back && !motion.matches && !navigator.connection?.saveData) {
    root.classList.add('opening');
    const controller = new AbortController();
    const options = {signal:controller.signal, passive:true};
    const clear = () => {
      if (controller.signal.aborted) return;
      controller.abort();
      root.classList.remove('opening', 'unveil');
      window.dispatchEvent(new Event('coverclosed'));
    };
    for (const type of ['keydown','pointerdown','wheel','scroll','hashchange','pagehide']) {
      window.addEventListener(type, clear, options);
    }
    motion.addEventListener('change', clear, options);
    // Prepare just the portrait and wordmark. Never wait for WebGL or the archive.
    const portrait = new Image();
    portrait.src = './assets/images/my-avatar1.webp';
    const runner = new Image();
    runner.src = './assets/mouse/run.webp';
    const photo = portrait.decode().catch(() => {});
    document.addEventListener('animationend', async event => {
      if (event.animationName === 'lap') {
        await Promise.allSettled([photo, document.fonts.ready]);
        if (!controller.signal.aborted) root.classList.add('unveil');
      } else if (event.animationName === 'lift-cover' || event.animationName === 'cover-limit') clear();
    }, options);
    // Slow graphics startup can delay the first animation frame. The wall-clock
    // escape hatch must not rely on a single frame or animation event firing.
    setTimeout(clear, 1950);
  }
  document.addEventListener('DOMContentLoaded', () => {
    const status = document.getElementById('count');
    if (status?.querySelector('span')) {
      status.textContent = 'Project filters unavailable. Reload or use the case studies above.';
    }
  }, {once:true});
}
