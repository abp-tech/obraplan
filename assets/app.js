document.querySelectorAll('.demo-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const email = new FormData(form).get('email').trim();
    const subject = 'Solicitud de demo · Obra Plan ERP';
    const body = `Hola,\n\nMe gustaría solicitar una demo de Obra Plan ERP.\n\nMi correo corporativo: ${email}\n\nGracias.`;
    const href = `mailto:info@obraplan.es?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const status = form.nextElementSibling;
    if (status?.classList.contains('form-status')) {
      status.replaceChildren(document.createTextNode('Se abrirá tu aplicación de correo. Revisa y envía la solicitud desde allí. Si no se abre, escribe a '));
      const fallback = document.createElement('a');
      fallback.href = href;
      fallback.textContent = 'info@obraplan.es';
      status.append(fallback, document.createTextNode('.'));
      status.hidden = false;
    }
    window.location.href = href;
  });
});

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
