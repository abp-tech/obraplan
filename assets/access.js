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
  const endpoint = form.getAttribute('action');
  const configured = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint || '');
  const resetSending = () => {
    button.disabled = !configured;
    button.textContent = 'Enviar solicitud';
    form.removeAttribute('aria-busy');
    status.hidden = true;
  };
  window.addEventListener('pageshow', () => { resetSending(); update(); });
  resetSending();
  form.addEventListener('input', (event) => event.target.setCustomValidity?.(''));
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!configured || form.getAttribute('aria-busy') === 'true') return;
    for (const field of [form.elements.nombre, company, form.elements.cargo]) {
      if (field.required && !field.value.trim()) field.setCustomValidity('Completa este campo.');
    }
    if (!form.reportValidity() || form.elements._gotcha.value) return;
    button.disabled = true;
    button.textContent = 'Enviando…';
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Estamos enviando tu solicitud…';
    status.hidden = false;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(endpoint, {method: 'POST', body: new FormData(form), headers: {Accept: 'application/json'}, signal: controller.signal});
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error('Submission was not accepted');
      window.location.assign('../solicitud-recibida/');
    } catch {
      button.disabled = false;
      button.textContent = 'Reintentar envío';
      form.removeAttribute('aria-busy');
      status.textContent = 'No hemos podido confirmar el envío. Tus datos siguen aquí para que puedas reintentarlo. También puedes contactar con info@obraplan.es.';
    } finally { clearTimeout(timeout); }
  });
}
