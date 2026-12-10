/**
 * Highlights the header menu link of the section the visitor is in (owner request, 2026-12-10).
 * A section becomes current when its top passes 40% of the screen height, or 300 px on tall
 * screens so a short section is not skipped. Sections without a menu
 * link keep the previous one lit, except the hero and the contact block, which light none.
 */
const links = [...document.querySelectorAll<HTMLAnchorElement>('.navl a[href^="#"]')];
const linkFor = new Map(links.map((a) => [a.hash.slice(1), a]));
const CLEARS = ['inicio', 'contacto'];
const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')].filter(
  (s) => linkFor.has(s.id) || CLEARS.includes(s.id),
);

let current: HTMLAnchorElement | undefined;
let queued = false;

const update = () => {
  queued = false;
  const line = Math.min(innerHeight * 0.4, 300);
  const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const section = atEnd ? sections.at(-1) : sections.findLast((s) => s.getBoundingClientRect().top <= line);
  const next = section && linkFor.get(section.id);
  if (next === current) return;
  current?.removeAttribute('aria-current');
  next?.setAttribute('aria-current', 'true');
  current = next;
};

const queue = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(update);
};

addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue, { passive: true });
update();
