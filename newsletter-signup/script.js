const form = document.getElementById('signupForm');
const emailInput = document.getElementById('email');
const feedback = document.getElementById('feedback');
const btn = document.getElementById('submitBtn');
const success = document.getElementById('success');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();

  // Reset
  success.hidden = true;
  emailInput.classList.remove('error', 'success');
  feedback.textContent = '';

  // Validar
  if (!email) {
    emailInput.classList.add('error');
    feedback.textContent = 'Ingresa tu correo.';
    return;
  }

  if (!emailRegex.test(email)) {
    emailInput.classList.add('error');
    feedback.textContent = 'Formato de correo inválido.';
    return;
  }

  // Simular envío (loading)
  btn.classList.add('loading');
  btn.querySelector('.btn-text').textContent = 'Enviando...';
  emailInput.classList.add('success');

  setTimeout(() => {
    btn.classList.remove('loading');
    btn.querySelector('.btn-text').textContent = 'Suscribirme';
    form.hidden = true;
    success.hidden = false;
  }, 1500);
});

// Validar en vivo al escribir
emailInput.addEventListener('input', () => {
  emailInput.classList.remove('error');
  feedback.textContent = '';
});   
