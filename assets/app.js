const siteHeader = document.querySelector('body > header');
const menuToggle = siteHeader?.querySelector('.menu-toggle');
const primaryNavigation = siteHeader?.querySelector('#primary-navigation');

if (siteHeader && menuToggle && primaryNavigation) {
  document.documentElement.classList.add('js');
  menuToggle.hidden = false;
  const mobileNavigation = window.matchMedia('(max-width: 767px)');
  const updateHeaderHeight = () => {
    document.documentElement.style.setProperty('--header-height', `${Math.ceil(siteHeader.getBoundingClientRect().height)}px`);
  };
  const setMenuOpen = (open, restoreFocus = false) => {
    const expanded = open && mobileNavigation.matches;
    siteHeader.classList.toggle('is-menu-open', expanded);
    menuToggle.setAttribute('aria-expanded', String(expanded));
    menuToggle.textContent = expanded ? 'Cerrar' : 'Menú';
    if (restoreFocus) menuToggle.focus();
  };
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    setMenuOpen(open);
    if (open) primaryNavigation.querySelector('a')?.focus();
  });
  primaryNavigation.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !mobileNavigation.matches) return;
    setMenuOpen(false);
    const target = document.getElementById(link.hash.slice(1));
    if (target) {
      target.setAttribute('tabindex', '-1');
      requestAnimationFrame(() => target.focus({ preventScroll: true }));
    }
  });
  siteHeader.querySelector('.nav-demo')?.addEventListener('click', () => setMenuOpen(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') setMenuOpen(false, true);
  });
  document.addEventListener('click', (event) => {
    if (!siteHeader.contains(event.target)) setMenuOpen(false);
  });
  siteHeader.addEventListener('focusout', () => {
    requestAnimationFrame(() => { if (!siteHeader.contains(document.activeElement)) setMenuOpen(false); });
  });
  mobileNavigation.addEventListener('change', () => { setMenuOpen(false); updateHeaderHeight(); });
  if ('ResizeObserver' in window) new ResizeObserver(updateHeaderHeight).observe(siteHeader);
  window.addEventListener('resize', updateHeaderHeight, { passive: true });
  updateHeaderHeight();
}

document.querySelectorAll('[data-accordion]').forEach((group) => {
  const items = [...group.querySelectorAll('details')];
  items.forEach((item) => item.addEventListener('toggle', () => {
    if (!item.open) return;
    items.forEach((other) => { if (other !== item) other.open = false; });
  }));
});

document.querySelectorAll('[data-dialog]').forEach((trigger) => {
  trigger.addEventListener('click', () => document.getElementById(trigger.dataset.dialog)?.showModal());
});
document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  } });
});
