import { describe, it, expect } from 'vitest';

// Тестируем чистые функции (повторяем логику, чтобы тесты были независимы от DOM)
function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.includes('@') && trimmed.includes('.');
}

function isValidPassword(value: string): boolean {
  return value.length >= 6;
}

describe('isValidEmail', () => {
  it('принимает корректный email', () => {
    expect(isValidEmail('admin@example.com')).toBe(true);
  });

  it('отклоняет строку без @', () => {
    expect(isValidEmail('admin')).toBe(false);
  });

  it('отклоняет строку без точки', () => {
    expect(isValidEmail('admin@example')).toBe(false);
  });
});

describe('isValidPassword', () => {
  it('принимает пароль из 6 символов', () => {
    expect(isValidPassword('123456')).toBe(true);
  });

  it('отклоняет короткий пароль', () => {
    expect(isValidPassword('123')).toBe(false);
  });
});