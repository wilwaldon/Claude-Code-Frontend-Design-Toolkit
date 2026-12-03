// Shared by the approved opening studies. The page reads and works without this file:
// it adds the bar's change of colour, the scroll-linked parts, and starts the entrance
// once the opening photograph is ready.
(() => {
  const root = document.documentElement;
  const bar = document.querySelector('.bar');
  const over = !!bar && bar.classList.contains('bar--over');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('[data-recede]'); // A, B and D: the opening whose parts follow the scroll
  const grow = document.querySelector('[data-grow]');   // not used by A, B or D: a photograph that widens to the window
  const clamp = (v) => Math.min(1, Math.max(0, v));
  let growStart = null, queued = false;

  const measure = () => { if (grow) growStart = grow.getBoundingClientRect().top + scrollY; };
  const frame = () => {
    queued = false;
    const y = scrollY, vh = innerHeight, bh = bar ? bar.offsetHeight : 0;
    if (bar) bar.classList.toggle('solid', y > (over ? vh - bh : 16));
    if (calm.matches) return;
    if (hero) hero.style.setProperty('--p', clamp(y / vh).toFixed(4));
    if (grow && growStart !== null) grow.style.setProperty('--p', clamp(y / Math.max(1, growStart - bh)).toFixed(4));
  };
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };

  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { measure(); onScroll(); });
  addEventListener('load', () => { measure(); onScroll(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); onScroll(); });
  measure(); frame();

  const img = document.querySelector('[data-opening]');
  const go = () => root.classList.add('go');
  if (!img) go();
  else { (img.decode ? img.decode() : Promise.resolve()).then(go, go); setTimeout(go, 1500); }
})();
