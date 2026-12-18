// main.js: связка интерфейса с операциями и утилитами.
// Импорты строго с ./ и расширением .js.

import ops from './operations.js';
import { formatResult, formatEntry, lastEntries, successfulEntries, averageOf } from './utils.js';

const HISTORY_LIMIT = 8;

const leftInput = document.getElementById('leftNum');
const rightInput = document.getElementById('rightNum');
const opSelect = document.getElementById('opSelect');
const resultLine = document.getElementById('resultLine');
const errorLine = document.getElementById('errorLine');
const historyList = document.getElementById('historyList');
const historySummary = document.getElementById('historySummary');

let history = [];

// guard clause: ранний выход, если ввод не похож на число
function readNumber(input) {
  const value = Number(input.value);
  if (input.value.trim() === '' || Number.isNaN(value)) {
    return null;
  }
  return value;
}

function calculate() {
  const left = readNumber(leftInput);
  const right = readNumber(rightInput);

  if (left === null || right === null) {
    errorLine.textContent = 'Enter two valid numbers before calculating.';
    return;
  }

  const symbol = opSelect.value;
  const operation = ops[symbol];
  const outcome = operation(left, right);

  const entry = {
    left: formatResult(left),
    right: formatResult(right),
    symbol: symbol,
    ok: outcome.ok,
    display: outcome.ok ? formatResult(outcome.value) : outcome.error
  };

  // состояние меняется только здесь, при перерисовке массив не трогаем
  history = [...history, entry];

  if (outcome.ok) {
    resultLine.textContent = `${entry.left} ${symbol} ${entry.right} = ${entry.display}`;
    errorLine.textContent = '';
  } else {
    resultLine.textContent = 'No result.';
    errorLine.textContent = outcome.error;
  }

  renderHistory();
}

function renderHistory() {
  const shown = lastEntries(history, HISTORY_LIMIT);

  if (shown.length === 0) {
    historyList.innerHTML = '';
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = 'Empty.';
    historyList.appendChild(empty);
    historySummary.textContent = 'No calculations yet.';
    return;
  }

  // map превращает записи в элементы списка, исходный массив не меняется
  const items = shown.map(function (entry) {
    const li = document.createElement('li');
    li.textContent = formatEntry(entry);
    if (!entry.ok) {
      li.classList.add('failed');
    }
    return li;
  });

  historyList.innerHTML = '';
  items.forEach(function (item) {
    historyList.appendChild(item);
  });

  const okEntries = successfulEntries(history);
  const values = okEntries.map(function (entry) { return Number(entry.display); });
  const recent = lastEntries(okEntries, HISTORY_LIMIT).map(function (entry) {
    return Number(entry.display);
  });

  historySummary.textContent =
    `shown: ${shown.length} of ${history.length}, ` +
    `success: ${okEntries.length}, ` +
    `average of shown: ${formatResult(averageOf(recent))}, ` +
    `average of all: ${formatResult(averageOf(values))}`;
}

function clearHistory() {
  history = [];
  resultLine.textContent = 'Result will appear here.';
  errorLine.textContent = '';
  renderHistory();
}

document.getElementById('btnCalc').addEventListener('click', calculate);
document.getElementById('btnClear').addEventListener('click', clearHistory);

// Enter в любом из полей запускает вычисление
[leftInput, rightInput].forEach(function (input) {
  input.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      calculate();
    }
  });
});

renderHistory();
