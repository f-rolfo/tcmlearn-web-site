/**
 * Atlas phone state: view (liso | rx | org), body (m | f) and the automatic tour.
 * The tour advances every 7.2 s (liso → rx → org → liso, flipping the body on each
 * return to liso) until the visitor picks a view. It never runs under reduced motion.
 * The point-tap demo restarts from 0 % every time the view becomes liso.
 */
import type { AtlasBody as Body, AtlasView as View } from '../i18n/types';

const NEXT_VIEW: Record<View, View> = { liso: 'rx', rx: 'org', org: 'liso' };
const TOUR_MS = 7200;

const phone = document.querySelector<HTMLElement>('[data-atlas-phone]');
if (phone) {
  const scope = phone.closest('section') ?? document;
  const viewButtons = scope.querySelectorAll<HTMLButtonElement>('[data-mode-btn]');
  const bodyButtons = scope.querySelectorAll<HTMLButtonElement>('[data-sex-btn]');
  const demo = phone.querySelector<HTMLElement>('[data-demo]');

  let view: View = phone.dataset.mode === 'rx' || phone.dataset.mode === 'org' ? phone.dataset.mode : 'liso';
  let body: Body = phone.dataset.sex === 'f' ? 'f' : 'm';

  const restartDemo = () => {
    if (!demo) return;
    demo.classList.remove('run');
    void demo.offsetWidth; // force a reflow so the animations start again from 0 %
    demo.classList.add('run');
  };

  const render = (nextView: View, nextBody: Body) => {
    const enteringLiso = nextView === 'liso' && view !== 'liso';
    view = nextView;
    body = nextBody;
    phone.dataset.mode = view;
    phone.dataset.sex = body;
    for (const b of viewButtons) b.setAttribute('aria-pressed', String(b.dataset.modeBtn === view));
    for (const b of bodyButtons) b.setAttribute('aria-pressed', String(b.dataset.sexBtn === body));
    if (enteringLiso) restartDemo();
  };

  let tour: number | undefined;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion) {
    tour = window.setInterval(() => {
      const nextView = NEXT_VIEW[view];
      const nextBody = nextView === 'liso' ? (body === 'm' ? 'f' : 'm') : body;
      render(nextView, nextBody);
    }, TOUR_MS);
  }

  for (const b of viewButtons) {
    b.addEventListener('click', () => {
      if (tour !== undefined) {
        window.clearInterval(tour);
        tour = undefined;
      }
      render(b.dataset.modeBtn as View, body);
    });
  }
  for (const b of bodyButtons) {
    b.addEventListener('click', () => render(view, b.dataset.sexBtn as Body));
  }
}
