// Bottom sheet for phones, shared by both views. Below 700px the panel docks to the bottom
// and collapses to its pinned header (logo + 3D/2D switcher) so the map stays reachable.
// Publishes two CSS lengths: --peek (collapsed height) and --sheet-h (current height, 0 on
// desktop) so page layout can sit above the sheet.
(() => {
  const panel = document.getElementById('panel');
  const head = panel.querySelector('.panel-head');
  const grab = document.getElementById('sheetToggle');
  const phone = matchMedia('(max-width: 700px)');
  const root = document.documentElement.style;

  const set = (collapsed) => {
    panel.classList.toggle('collapsed', collapsed);
    grab.setAttribute('aria-expanded', String(!collapsed));
    if (collapsed) panel.scrollTop = 0;
  };
  grab.addEventListener('click', () => set(!panel.classList.contains('collapsed')));

  // Swipe the header down to collapse, up to expand.
  let startY = null;
  head.addEventListener('touchstart', (e) => { startY = e.touches[0].clientY; }, { passive: true });
  head.addEventListener('touchend', (e) => {
    if (startY === null) return;
    const dy = e.changedTouches[0].clientY - startY;
    startY = null;
    if (Math.abs(dy) > 24) set(dy > 0);
  });

  const measure = () => {
    root.setProperty('--peek', `${head.offsetHeight + 1}px`);
    root.setProperty('--sheet-h', `${phone.matches ? panel.offsetHeight : 0}px`);
  };
  new ResizeObserver(measure).observe(panel);
  phone.addEventListener('change', measure);
  measure();

  // Pages call this when the next step happens on the map (placing the massing, drawing).
  window.collapseSheet = () => { if (phone.matches) set(true); };
})();
