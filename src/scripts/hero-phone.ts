/** Hero phone: a tab button switches the visible app screen. Nothing else. */
for (const phone of document.querySelectorAll<HTMLElement>('[data-hero-phone]')) {
  const buttons = phone.querySelectorAll<HTMLButtonElement>('[data-tab-btn]');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const key = button.dataset.tabBtn;
      if (!key) return;
      phone.dataset.tab = key;
      for (const other of buttons) {
        if (other === button) other.setAttribute('aria-current', 'true');
        else other.removeAttribute('aria-current');
      }
    });
  }
}

export {};
