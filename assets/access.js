const form = document.querySelector('.contact-form');
if (form) {
  const reason = form.elements.motivo;
  const trialFields = form.querySelector('[data-trial-fields]');
  const teamFields = form.querySelector('[data-team-fields]');
  const audience = form.elements.participantes;
  const company = form.elements.empresa;
  const companyLabel = form.querySelector('[data-company-label]');
  const button = form.querySelector('[type=submit]');
  const status = document.getElementById('contact-status');
  const setSection = (section, visible) => {
    section.hidden = !visible;
    section.disabled = !visible;
  };
  const update = () => {
    const trial = reason.value === 'Solicitar acceso de prueba';
    const collaboration = reason.value === 'Colaborar en su desarrollo';
    setSection(trialFields, trial);
    setSection(teamFields, trial && audience.value === 'Mi equipo');
    company.required = !collaboration;
    company.setCustomValidity('');
    companyLabel.textContent = collaboration ? 'Empresa (opcional)' : 'Empresa';
    form.elements._subject.value = 'Obra Plan · ' + (reason.value || 'Solicitud de contacto');
  };
  reason.addEventListener('change', update);
  audience.addEventListener('change', update);
  const preset = new URLSearchParams(location.search).get('motivo');
  if (preset === 'prueba' || location.hash === '#solicitar-invitacion') reason.value = 'Solicitar acceso de prueba';
  else if (preset === 'colaboracion') reason.value = 'Colaborar en su desarrollo';
  else if (preset === 'informacion') reason.value = 'Conocer Obra Plan';
  update();
  const resetSending = () => {
    button.disabled = false;
    button.textContent = 'Enviar solicitud';
    form.removeAttribute('aria-busy');
    status.hidden = true;
  };
  window.addEventListener('pageshow', () => { resetSending(); update(); });
  form.addEventListener('input', (event) => event.target.setCustomValidity?.(''));
  form.addEventListener('submit', (event) => {
    if (form.getAttribute('aria-busy') === 'true') { event.preventDefault(); return; }
    for (const field of [form.elements.nombre, company, form.elements.cargo]) {
      if (field.required && !field.value.trim()) field.setCustomValidity('Completa este campo.');
    }
    if (!form.reportValidity()) { event.preventDefault(); return; }
    if (form.elements._honey.value) { event.preventDefault(); return; }
    button.disabled = true;
    button.textContent = 'Enviando…';
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Continuarás a la comprobación antispam. Después del envío volverás a Obra Plan.';
    status.hidden = false;
    // The provider handles the HTTPS POST and redirects after processing it.
    setTimeout(() => {
      if (document.visibilityState === 'visible' && form.getAttribute('aria-busy') === 'true') {
        resetSending();
        status.textContent = 'Si no has podido completar el envío, vuelve a intentarlo. Tus datos siguen en el formulario. También puedes escribir a info@obraplan.es.';
        status.hidden = false;
      }
    }, 30000);
  });
}
