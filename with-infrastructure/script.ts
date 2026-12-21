// Именованные функции с типами
function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.includes('@') && trimmed.includes('.');
}

function isValidPassword(value: string): boolean {
  return value.length >= 6;
}

function showError(
  input: HTMLInputElement,
  errorElement: HTMLElement,
  message: string
): void {
  input.style.borderColor = '#d11124';
  errorElement.textContent = message;
}

function clearError(input: HTMLInputElement, errorElement: HTMLElement): void {
  input.style.borderColor = '#999';
  errorElement.textContent = '';
}

// Находим элементы и приводим к нужным типам
const form = document.getElementById('loginForm') as HTMLFormElement;
const emailInput = document.getElementById('email') as HTMLInputElement;
const passwordInput = document.getElementById('password') as HTMLInputElement;
const emailError = document.getElementById('emailError') as HTMLElement;
const passwordError = document.getElementById('passwordError') as HTMLElement;
const togglePasswordBtn = document.getElementById('togglePassword') as HTMLButtonElement;
const rememberCheckbox = document.getElementById('remember') as HTMLInputElement;

const VALID_EMAIL: string = 'admin@example.com';
const VALID_PASSWORD: string = '123456';

// Восстановление сохранённых данных
const savedEmail = localStorage.getItem('savedEmail');
if (savedEmail) {
  emailInput.value = savedEmail;
}
if (localStorage.getItem('savedRemember') === 'true') {
  rememberCheckbox.checked = true;
}

// Показ/скрытие пароля
togglePasswordBtn.addEventListener('click', () => {
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    togglePasswordBtn.textContent = 'hide';
  } else {
    passwordInput.type = 'password';
    togglePasswordBtn.textContent = 'show';
  }
});

// Отправка формы
form.addEventListener('submit', (event: SubmitEvent) => {
  event.preventDefault();

  let hasErrors = false;

  if (!isValidEmail(emailInput.value)) {
    showError(emailInput, emailError, 'Введите корректный email');
    hasErrors = true;
  } else {
    clearError(emailInput, emailError);
  }

  if (!isValidPassword(passwordInput.value)) {
    showError(
      passwordInput,
      passwordError,
      'Пароль должен быть не короче 6 символов'
    );
    hasErrors = true;
  } else {
    clearError(passwordInput, passwordError);
  }

  if (hasErrors) return;

  if (
    emailInput.value.trim() === VALID_EMAIL &&
    passwordInput.value === VALID_PASSWORD
  ) {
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