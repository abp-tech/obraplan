const invitationForm = document.querySelector('.invitation-form');
const invitationDetails = document.querySelector('.access-invite');
const openInvitation = () => {
  if (location.hash === '#solicitar-invitacion' && invitationDetails) invitationDetails.open = true;
};
openInvitation();
window.addEventListener('hashchange', openInvitation);

if (invitationForm) {
  const status = document.getElementById('invitation-status');
  const draftLink = status.querySelector('a');
  const copyButton = status.querySelector('button');
  let draftText = '';
  invitationForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!invitationForm.reportValidity()) return;
    const data = new FormData(invitationForm);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    if (!name) {
      invitationForm.elements.name.setCustomValidity('Escribe tu nombre.');
      invitationForm.elements.name.reportValidity();
      return;
    }
    const role = String(data.get('role') || '').trim();
    const comment = String(data.get('comment') || '').trim();
    const subject = 'Solicitud de invitación · Obra Plan';
    const body = `Hola,\n\nMe gustaría solicitar una invitación para probar Obra Plan y colaborar en su desarrollo.\n\nNombre: ${name}\nCorreo de contacto: ${email}\nTipo de colaboración: ${role}\n${comment ? `\nComentario:\n${comment}\n` : ''}\nGracias.`;
    const href = `mailto:info@obraplan.es?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    draftLink.href = href;
    draftText = `Para: info@obraplan.es\nAsunto: ${subject}\n\n${body}`;
    status.hidden = false;
    copyButton.textContent = 'Copiar solicitud';
    window.location.href = href;
  });
  invitationForm.elements.name.addEventListener('input', () => invitationForm.elements.name.setCustomValidity(''));
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draftText);
      copyButton.textContent = 'Solicitud copiada';
    } catch {
      copyButton.textContent = 'No se ha podido copiar. Abre el correo preparado.';
    }
  });
}
