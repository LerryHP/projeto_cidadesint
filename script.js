const anonymousToggle = document.querySelector('#anonymous');
const nameField = document.querySelector('#nameField');
const nameInput = document.querySelector('#name');
const messageInput = document.querySelector('#message');
const charCount = document.querySelector('#charCount');
const form = document.querySelector('#contributionForm');
const toast = document.querySelector('#toast');
const closeToast = document.querySelector('#closeToast');

anonymousToggle.addEventListener('change', () => {
  const isAnonymous = anonymousToggle.checked;
  nameField.hidden = isAnonymous;
  nameInput.required = false;
  if (isAnonymous) nameInput.value = '';
});

messageInput.addEventListener('input', () => {
  charCount.textContent = `${messageInput.value.length}/700`;
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  // Protótipo apenas visual: nenhum dado é enviado ou armazenado.
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 5500);
  form.reset();
  anonymousToggle.checked = true;
  nameField.hidden = true;
  charCount.textContent = '0/700';
});

form.addEventListener('reset', () => {
  window.setTimeout(() => {
    nameField.hidden = true;
    anonymousToggle.checked = true;
    charCount.textContent = '0/700';
  }, 0);
});

closeToast.addEventListener('click', () => toast.classList.remove('show'));
