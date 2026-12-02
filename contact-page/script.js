const form = document.getElementById('contactForm');
const successMsg = document.getElementById('successMsg');

const fields = {
  nombre: {
    el: document.getElementById('nombre'),
    errorEl: document.getElementById('nombreError'),
    validate(value) {
      if (!value.trim()) return 'El nombre es obligatorio.';
      if (value.trim().length < 3) return 'Mínimo 3 caracteres.';
      if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(value)) return 'Solo letras y espacios.';
      return '';
    }
  },
  email: {
    el: document.getElementById('email'),
    errorEl: document.getElementById('emailError'),
    validate(value) {
      if (!value.trim()) return 'El email es obligatorio.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Formato de email inválido.';
      return '';
    }
  },
  telefono: {
    el: document.getElementById('telefono'),
    errorEl: document.getElementById('telefonoError'),
    validate(value) {
      if (!value.trim()) return '';
      if (!/^\+?[\d\s\-]{7,15}$/.test(value)) return 'Teléfono inválido (7-15 dígitos).';
      return '';
    }
  },
  asunto: {
    el: document.getElementById('asunto'),
    errorEl: document.getElementById('asuntoError'),
    validate(value) {
      if (!value.trim()) return 'El asunto es obligatorio.';
      if (value.trim().length < 5) return 'Mínimo 5 caracteres.';
      return '';
    }
  },
  mensaje: {
    el: document.getElementById('mensaje'),
    errorEl: document.getElementById('mensajeError'),
    validate(value) {
      if (!value.trim()) return 'El mensaje es obligatorio.';
      if (value.trim().length < 10) return 'Mínimo 10 caracteres.';
      return '';
    }
  }
};

function validateField(key) {
  const field = fields[key];
  const error = field.validate(field.el.value);
  field.el.classList.remove('valid', 'invalid');

  if (error) {
    field.el.classList.add('invalid');
    field.errorEl.textContent = error;
    return false;
  } else {
    if (field.el.value.trim()) field.el.classList.add('valid');
    field.errorEl.textContent = '';
    return true;
  }
}

Object.keys(fields).forEach((key) => {
  fields[key].el.addEventListener('blur', () => validateField(key));
  fields[key].el.addEventListener('input', () => {
    fields[key].el.classList.remove('invalid');
    fields[key].errorEl.textContent = '';
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  successMsg.hidden = true;

  let allValid = true;
  Object.keys(fields).forEach((key) => {
    if (!validateField(key)) allValid = false;
  });

  if (allValid) {
    successMsg.hidden = false;
    form.reset();
    Object.values(fields).forEach((f) => {
      f.el.classList.remove('valid', 'invalid');
    });
  }
});   
