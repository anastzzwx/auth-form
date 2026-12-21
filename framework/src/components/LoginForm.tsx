import { useState, type FormEvent } from 'react';
import { SocialButtons } from './SocialButtons';
import { InputField } from './InputField';

const VALID_EMAIL = 'admin@example.com';
const VALID_PASSWORD = '123456';

function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.includes('@') && trimmed.includes('.');
}

function isValidPassword(value: string): boolean {
  return value.length >= 6;
}

export function LoginForm() {
  const [email, setEmail] = useState(
    () => localStorage.getItem('savedEmail') || ''
  );
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(
    () => localStorage.getItem('savedRemember') === 'true'
  );
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    let hasErrors = false;

    if (!isValidEmail(email)) {
      setEmailError('Введите корректный email');
      hasErrors = true;
    } else {
      setEmailError('');
    }

    if (!isValidPassword(password)) {
      setPasswordError('Пароль должен быть не короче 6 символов');
      hasErrors = true;
    } else {
      setPasswordError('');
    }

    if (hasErrors) return;

    if (email.trim() === VALID_EMAIL && password === VALID_PASSWORD) {
      alert('Вы успешно вошли!');
    } else {
      setPasswordError('Неверный email или пароль');
    }

    if (remember) {
      localStorage.setItem('savedEmail', email.trim());
      localStorage.setItem('savedRemember', 'true');
    } else {
      localStorage.removeItem('savedEmail');
      localStorage.removeItem('savedRemember');
    }
  };

  return (
    <section className="auth">
      <h1 className="auth__title">Sign in</h1>

      <form className="form" id="loginForm" onSubmit={handleSubmit} noValidate>
        <SocialButtons />

        <div className="form__divider" aria-hidden="true">
          or
        </div>

        <InputField
          id="email"
          label="Email or phone"
          type="text"
          value={email}
          onChange={setEmail}
          placeholder="Email or phone"
          autoComplete="username"
          error={emailError}
        />

        <div className="form__field">
          <label htmlFor="password" className="form__label">
            Password
          </label>
          <div className="form__password-wrapper">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              className="form__input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              autoComplete="current-password"
              required
              aria-required="true"
            />
            <button
              type="button"
              className="form__toggle-password"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'hide' : 'show'}
            </button>
          </div>
          {passwordError && (
            <span className="form__error" role="alert" aria-live="polite">
              {passwordError}
            </span>
          )}
        </div>

        <a href="#" className="form__forgot">
          Forgot password?
        </a>

        <div className="form__checkbox">
          <input
            type="checkbox"
            id="remember"
            className="form__checkbox-input"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          <label htmlFor="remember" className="form__checkbox-label">
            Keep me logged in
          </label>
        </div>

        <button type="submit" className="form__submit">
          Sign in
        </button>
      </form>

      <p className="auth__join">
        New to LinkedIn?{' '}
        <a href="#" className="auth__join-link">
          Join now
        </a>
      </p>
    </section>
  );
}