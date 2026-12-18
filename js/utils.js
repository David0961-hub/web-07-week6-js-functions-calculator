// Вспомогательные функции: rest, spread и шаблонные строки.

// rest-параметр собирает любое количество чисел в один массив
export function sum(...nums) {
  return nums.reduce(function (total, n) { return total + n; }, 0);
}

export function average(...nums) {
  if (nums.length === 0) {
    return 0;
  }
  return sum(...nums) / nums.length;
}

// spread разворачивает массив при передаче в sum/average
export function averageOf(list) {
  return average(...list);
}

export function roundTo(value, digits) {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

export function formatResult(value) {
  const rounded = roundTo(value, 6);
  // убираем хвостовые нули: 4.500000 -> 4.5
  return String(parseFloat(rounded.toFixed(6)));
}

export function formatEntry(entry) {
  return `${entry.left} ${entry.symbol} ${entry.right} = ${entry.display}`;
}

// Последние N записей: slice не меняет исходный массив
export function lastEntries(history, count) {
  return history.slice(-count);
}

// Только успешные вычисления, снова без мутации исходного массив
export function successfulEntries(history) {
  return history.filter(function (entry) { return entry.ok; });
}
