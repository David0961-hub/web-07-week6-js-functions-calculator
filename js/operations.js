// Операции калькулятора: объект с функциями первого класса.
// Каждая функция возвращает одинаковую структуру { ok, value, error }.

export function add(a, b) {
  return { ok: true, value: a + b, error: null };
}

export function subtract(a, b) {
  return { ok: true, value: a - b, error: null };
}

export function multiply(a, b) {
  return { ok: true, value: a * b, error: null };
}

export function divide(a, b) {
  if (b === 0) {
    return { ok: false, value: null, error: 'Division by zero is not allowed.' };
  }
  return { ok: true, value: a / b, error: null };
}

export function remainder(a, b) {
  if (b === 0) {
    return { ok: false, value: null, error: 'Remainder by zero is not allowed.' };
  }
  return { ok: true, value: a % b, error: null };
}

export function power(a, b) {
  return { ok: true, value: a ** b, error: null };
}

// Имя операции -> функция. Порядок ключей задаёт порядок кнопок.
export const ops = {
  '+': add,
  '-': subtract,
  '*': multiply,
  '/': divide,
  '%': remainder,
  '^': power
};

export default ops;
