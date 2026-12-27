const form = document.querySelector('.contact-form');
if (form) {
  const reasons = [...form.querySelectorAll('[name=motivo]')];
  const reasonGroup = form.querySelector('.contact-reasons');
  const trialFields = form.querySelector('[data-trial-fields]');
  const teamFields = form.querySelector('[data-team-fields]');
  const audience = form.elements.participantes;
  const company = form.elements.empresa;
  const companyLabel = form.querySelector('[data-company-label]');
  const companyHint = document.getElementById('company-hint');
  const button = form.querySelector('[type=submit]');
  const status = document.getElementById('contact-status');
  const summary = document.getElementById('contact-errors');
  const endpoint = form.getAttribute('action');
  const configured = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint || '');
  const captchaContainer = document.getElementById('contact-captcha');
  const captchaHint = document.getElementById('captcha-hint');
  const captchaError = document.getElementById('captcha-error');
  const captchaRetry = document.getElementById('captcha-retry');
  let captchaWidget;
  let captchaReady = false;
  let captchaLoadTimer;
  const showCaptchaError = (message) => {
    captchaError.textContent = message;
    captchaError.hidden = !message;
    if (message) captchaContainer.setAttribute('aria-invalid', 'true');
    else captchaContainer.removeAttribute('aria-invalid');
  };
  const captchaResponse = () => {
    try { return captchaReady && window.grecaptcha ? window.grecaptcha.getResponse(captchaWidget) : ''; }
    catch { return ''; }
  };
  const resetCaptcha = () => {
    if (captchaReady && window.grecaptcha) window.grecaptcha.reset(captchaWidget);
  };
  const captchaUnavailable = () => {
    clearTimeout(captchaLoadTimer);
    captchaHint.textContent = 'La comprobación de seguridad no está disponible.';
    showCaptchaError('Reintenta cargarla. Si el problema continúa, puedes escribir a info@obraplan.es.');
    captchaRetry.hidden = false;
  };
  window.obraPlanCaptchaLoaded = () => {
    clearTimeout(captchaLoadTimer);
    if (captchaReady) return;
    try {
      captchaWidget = window.grecaptcha.render(captchaContainer, {
        sitekey: captchaContainer.dataset.sitekey,
        theme: 'light',
        size: captchaContainer.clientWidth < 304 ? 'compact' : 'normal',
        callback: () => { showCaptchaError(''); captchaHint.textContent = 'Comprobación completada.'; summary.querySelector('a[href="#contact-captcha"]')?.closest('li')?.remove(); if (!summary.querySelector('li')) summary.hidden = true; },
        'expired-callback': () => { captchaHint.textContent = 'La comprobación ha caducado.'; showCaptchaError('Marca de nuevo la casilla «No soy un robot».'); },
        'error-callback': () => { captchaHint.textContent = 'No se ha podido completar la comprobación.'; showCaptchaError('Revisa tu conexión y vuelve a marcar la casilla.'); captchaRetry.hidden = false; }
      });
      captchaReady = true;
      captchaHint.textContent = 'Marca la casilla «No soy un robot» antes de enviar.';
      captchaRetry.hidden = true;
      showCaptchaError('');
    } catch { captchaUnavailable(); }
  };
  const loadCaptcha = () => {
    captchaRetry.hidden = true;
    showCaptchaError('');
    captchaHint.textContent = 'Cargando comprobación de seguridad…';
    if (window.grecaptcha?.render && !captchaReady) { window.obraPlanCaptchaLoaded(); return; }
    document.getElementById('obraplan-recaptcha-api')?.remove();
    const script = document.createElement('script');
    script.id = 'obraplan-recaptcha-api';
    script.src = 'https://www.recaptcha.net/recaptcha/api.js?onload=obraPlanCaptchaLoaded&render=explicit&hl=es';
    script.async = true;
    script.onerror = captchaUnavailable;
    captchaLoadTimer = setTimeout(captchaUnavailable, 20000);
    document.head.append(script);
  };
  captchaRetry.addEventListener('click', () => {
    if (captchaReady) { resetCaptcha(); captchaRetry.hidden = true; showCaptchaError(''); }
    else loadCaptcha();
  });
  // Load Google only when the visitor starts interacting with this form.
  form.addEventListener('focusin', loadCaptcha, {once: true});
  const currentReason = () => form.elements.motivo.value;
  const fields = [
    {element: reasons[0], target: reasonGroup, error: 'reason-error', label: 'Selecciona qué te gustaría hacer.', missing: () => !currentReason()},
    {element: form.elements.nombre, error: 'name-error', label: 'Escribe tu nombre y apellidos.'},
    {element: form.elements.email, error: 'email-error', label: 'Escribe tu correo electrónico.'},
    {element: company, error: 'company-error', label: 'Escribe la empresa para la que solicitas la prueba.'},
    {element: captchaContainer, error: 'captcha-error', label: 'Completa la casilla «No soy un robot».', missing: () => !captchaResponse()}
  ];
  const setError = (field, message) => {
    const target = field.target || field.element;
    const error = document.getElementById(field.error);
    if (message) target.setAttribute('aria-invalid', 'true'); else target.removeAttribute('aria-invalid');
    error.textContent = message;
    error.hidden = !message;
  };
  const validate = (field) => {
    let message = '';
    if (field.missing ? field.missing() : field.element.required && !field.element.value.trim()) message = field.label;
    else if (field.element.type === 'email' && field.element.value && field.element.validity.typeMismatch) message = 'Revisa el correo. Usa un formato como nombre@empresa.com.';
    setError(field, message);
    return message;
  };
  const setSection = (section, visible) => { section.hidden = !visible; section.disabled = !visible; };
  const update = () => {
    const trial = currentReason() === 'Solicitar acceso de prueba';
    setSection(trialFields, trial);
    setSection(teamFields, trial && audience.value === 'Mi equipo');
    company.required = trial;
    companyHint.hidden = !trial;
    const marker = document.createElement('span');
    marker.className = trial ? 'required-mark' : 'field-optional';
    marker.textContent = trial ? '*' : '(opcional)';
    if (trial) marker.setAttribute('aria-hidden', 'true');
    companyLabel.replaceChildren(document.createTextNode('Empresa '), marker);
    form.elements._subject.value = 'Obra Plan · ' + (currentReason() || 'Solicitud de contacto');
    if (!trial) setError(fields[3], '');
    if (currentReason()) setError(fields[0], '');
    summary.hidden = true;
  };
  reasons.forEach((radio, index) => {
    radio.id = ['reason-info','reason-trial','reason-collab'][index];
    radio.addEventListener('change', update);
  });
  audience.addEventListener('change', update);
  const preset = new URLSearchParams(location.search).get('motivo');
  if (preset === 'prueba' || location.hash === '#solicitar-invitacion') form.elements.motivo.value = 'Solicitar acceso de prueba';
  else if (preset === 'colaboracion') form.elements.motivo.value = 'Colaborar en su desarrollo';
  else if (preset === 'informacion') form.elements.motivo.value = 'Conocer Obra Plan';
  update();
  const resetSending = () => {
    button.disabled = !configured;
    button.textContent = 'Enviar solicitud';
    form.removeAttribute('aria-busy');
    status.hidden = true;
    document.getElementById('delivery-notice').hidden = configured;
  };
  resetSending();
  window.addEventListener('pageshow', (event) => { resetSending(); update(); if (event.persisted) resetCaptcha(); });
  fields.slice(1, 4).forEach((field) => {
    field.element.addEventListener('blur', () => { if (field.element.value || field.element.hasAttribute('aria-invalid')) validate(field); });
    field.element.addEventListener('input', () => { if (field.element.hasAttribute('aria-invalid')) validate(field); });
  });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!configured || form.getAttribute('aria-busy') === 'true') return;
    const errors = fields.map((field) => ({field, message: validate(field)})).filter((item) => item.message);
    if (errors.length) {
      const heading = document.createElement('strong'); heading.textContent = 'Revisa estos campos antes de enviar:';
      const list = document.createElement('ul');
      errors.forEach(({field, message}) => {
        const li = document.createElement('li'); const link = document.createElement('a');
        link.href = '#' + field.element.id; link.textContent = message;
        link.addEventListener('click', () => field.element.focus()); li.append(link); list.append(li);
      });
      summary.replaceChildren(heading, list); summary.hidden = false; summary.focus(); return;
    }
    summary.hidden = true;
    if (form.elements._gotcha.value) return;
    button.disabled = true; button.textContent = 'Enviando…'; form.setAttribute('aria-busy', 'true');
    status.textContent = 'Estamos enviando tu solicitud…'; status.hidden = false;
    const payload = new FormData(form);
    payload.set('g-recaptcha-response', captchaResponse());
    const controller = new AbortController(); const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(endpoint, {method: 'POST', body: payload, headers: {Accept: 'application/json'}, signal: controller.signal});
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error('Submission was not accepted');
      window.location.assign('../solicitud-recibida/');
    } catch {
      resetCaptcha();
      showCaptchaError('Vuelve a completar la comprobación de seguridad antes de reintentar el envío.');
      button.disabled = false; button.textContent = 'Reintentar envío'; form.removeAttribute('aria-busy');
      status.textContent = 'No hemos podido confirmar el envío. Tus datos siguen aquí. Completa de nuevo la casilla y reintenta; también puedes contactar con info@obraplan.es.';
    } finally { clearTimeout(timeout); }
  });
}
