function isValidEmail(value) {
  const trimmed = value.trim();
  return trimmed.includes('@') && trimmed.includes('.');
}

function isValidPassword(value) {
  return value.length >= 6;
}

function showError(input, errorElement, message) {
  input.style.borderColor = '#d11124';
  errorElement.textContent = message;
}

function clearError(input, errorElement) {
  input.style.borderColor = '#999';
  errorElement.textContent = '';
}

const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const togglePasswordBtn = document.getElementById('togglePassword');
const rememberCheckbox = document.getElementById('remember');

const VALID_EMAIL = 'admin@example.com';
const VALID_PASSWORD = '123456';

if (localStorage.getItem('savedEmail')) {
  emailInput.value = localStorage.getItem('savedEmail');
}
if (localStorage.getItem('savedRemember') === 'true') {
  rememberCheckbox.checked = true;
}

togglePasswordBtn.addEventListener('click', () => {
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    togglePasswordBtn.textContent = 'hide';
  } else {
    passwordInput.type = 'password';
    togglePasswordBtn.textContent = 'show';
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  let hasErrors = false;

  if (!isValidEmail(emailInput.value)) {
    showError(emailInput, emailError, 'Введите корректный email');
    hasErrors = true;
  } else {
    clearError(emailInput, emailError);
  }

  if (!isValidPassword(passwordInput.value)) {
    showError(passwordInput, passwordError, 'Пароль должен быть не короче 6 символов');
    hasErrors = true;
  } else {
    clearError(passwordInput, passwordError);
  }

  if (hasErrors) return;

  if (emailInput.value.trim() === VALID_EMAIL && passwordInput.value === VALID_PASSWORD) {
    alert('Вы успешно вошли!');
  } else {
    showError(passwordInput, passwordError, 'Неверный email или пароль');
  }

  if (rememberCheckbox.checked) {
    localStorage.setItem('savedEmail', emailInput.value.trim());
    localStorage.setItem('savedRemember', 'true');
  } else {
    localStorage.removeItem('savedEmail');
    localStorage.removeItem('savedRemember');
  }
});