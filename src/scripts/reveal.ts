/**
 * Section reveal, "from the sides" (owner choice, 2026-12-09): each .rv block fades in once as it
 * enters the screen. Blocks on the left half come from the left, blocks on the right half from the
 * right, wide or centered blocks rise from below. Blocks entering together follow each other by
 * 80 ms. Runs only when the head script in LandingPage.astro set html.reveal.
 */
const html = document.documentElement;

if (html.classList.contains('reveal')) {
  const blocks = [...document.querySelectorAll<HTMLElement>('main .rv')];
  const SHIFT = 70;
  const RISE = 36;

  /** Choose each hidden block's starting offset from where it sits in the layout. */
  const place = () => {
    const vw = html.clientWidth;
    for (const el of blocks) {
      if (el.classList.contains('in')) continue;
      const r = el.getBoundingClientRect();
      const left = r.left - Number(el.dataset.rvX ?? 0); // undo the current offset
      const side = r.width > vw * 0.7 ? 0 : left + r.width / 2 < vw / 2 ? -1 : 1;
      el.dataset.rvX = String(side * SHIFT);
      el.style.setProperty('--rv-x', `${side * SHIFT}px`);
      el.style.setProperty('--rv-y', side ? '0px' : `${RISE}px`);
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        const delay = order++ * 80;
        el.style.transitionDelay = `${delay}ms`;
        el.classList.add('in');
        observer.unobserve(el);
        // Afterwards drop the reveal transition so the cards' own hover transition applies again.
        setTimeout(() => {
          el.classList.add('done');
          el.style.transitionDelay = '';
        }, delay + 850);
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );

  place();
  for (const el of blocks) observer.observe(el);
  html.classList.add('reveal-on');
  addEventListener('resize', place, { passive: true });
}
