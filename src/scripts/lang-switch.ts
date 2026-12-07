/**
 * Footer language switch: remember the visitor's choice for the root chooser (/),
 * and keep the current section when switching between landing pages.
 * The link works without this script; it only adds the memory and the anchor.
 */
export const LANG_KEY = 'tcmlearn-lang';

for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-lang-switch]')) {
  link.addEventListener('click', () => {
    const target = link.dataset.langSwitch;
    try {
      if (target) localStorage.setItem(LANG_KEY, target);
    } catch {
      // Storage can be unavailable (private mode, blocked); the link still navigates.
    }
    const isLanding = /^\/(es|en)\/$/.test(new URL(link.href).pathname);
    if (isLanding && location.hash) {
      const url = new URL(link.href);
      url.hash = location.hash;
      link.href = url.toString();
    }
  });
}
