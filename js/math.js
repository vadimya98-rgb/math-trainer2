'use strict';

// --- Предмет -----------------------------------------------------------------
window.MATH_SUBJECT = {
  id: 'math',
  name: 'Математика',
  icon: '🔢',
  sub: 'сложение · вычитание · умножение · деление',
  color: '#2f6fb2',
  topics: {
    1: [
      { id: 'add10',   name: 'Сложение до 10',        icon: '➕', gen: () => genAdd(10) },
      { id: 'sub10',   name: 'Вычитание до 10',       icon: '➖', gen: () => genSub(10) },
      { id: 'add20',   name: 'Сложение до 20',        icon: '➕', gen: () => genAdd(20) },
      { id: 'sub20',   name: 'Вычитание до 20',       icon: '➖', gen: () => genSub(20) },
      { id: 'compare', name: 'Сравнение чисел',       icon: '🔍', pool: poolCompare },
    ],
    2: [
      { id: 'add100',  name: 'Сложение до 100',       icon: '➕', gen: () => genAdd(100) },
      { id: 'sub100',  name: 'Вычитание до 100',      icon: '➖', gen: () => genSub(100) },
      { id: 'table',   name: 'Таблица умножения',     icon: '✖️', gen: () => genMulTable() },
      { id: 'div9',    name: 'Деление на 2–9',        icon: '➗', gen: () => genDiv(9) },
      { id: 'task2',   name: 'Задачи на + и −',       icon: '📝', pool: poolTask2 },
    ],
    3: [
      { id: 'mul100',  name: 'Умножение до 100',      icon: '✖️', gen: () => genMul(100) },
      { id: 'div100',  name: 'Деление до 100',        icon: '➗', gen: () => genDiv(100) },
      { id: 'order',   name: 'Порядок действий',      icon: '🧮', gen: () => genOrder() },
      { id: 'frac',    name: 'Доли и дроби',          icon: '🍕', pool: poolFrac },
      { id: 'task3',   name: 'Задачи на × и ÷',       icon: '📝', pool: poolTask3 },
    ],
    4: [
      { id: 'add1000', name: 'Сложение до 1000',      icon: '➕', gen: () => genAdd(1000) },
      { id: 'sub1000', name: 'Вычитание до 1000',     icon: '➖', gen: () => genSub(1000) },
      { id: 'mul1000', name: 'Умножение до 1000',     icon: '✖️', gen: () => genMul(1000) },
      { id: 'div1000', name: 'Деление до 1000',       icon: '➗', gen: () => genDiv(1000) },
      { id: 'task4',   name: 'Задачи на все действия',icon: '📝', pool: poolTask4 },
    ],
  },
};

// --- Генераторы заданий ------------------------------------------------------
function genAdd(max) {
  const a = randInt(0, max);
  const b = randInt(0, max - a);
  return { text: a + ' + ' + b + ' = ?', answer: a + b };
}
function genSub(max) {
  const a = randInt(0, max);
  const b = randInt(0, a);
  return { text: a + ' − ' + b + ' = ?', answer: a - b };
}
function genMul(max) {
  const a = randInt(0, Math.floor(max / 2));
  const b = randInt(0, Math.floor(max / 2));
  return { text: a + ' × ' + b + ' = ?', answer: a * b };
}
function genDiv(max) {
  const b = randInt(2, 9);
  const a = b * randInt(0, Math.floor(max / b));
  return { text: a + ' ÷ ' + b + ' = ?', answer: a / b };
}
function genMulTable() {
  const b = randInt(2, 9);
  const a = randInt(2, 9);
  return { text: a + ' × ' + b + ' = ?', answer: a * b };
}
function genOrder() {
  const a = randInt(1, 9);
  const b = randInt(1, 9);
  const c = randInt(1, 9);
  return { text: a + ' + ' + b + ' × ' + c + ' = ?', answer: a + b * c };
}
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// --- Пулы задач --------------------------------------------------------------
function poolCompare() {
  const a = randInt(0, 50);
  const b = randInt(0, 50);
  const ops = ['<', '>', '='];
  const correct = a < b ? 0 : a > b ? 1 : 2;
  return { text: a + ' ? ' + b, options: ops, correctIndex: correct };
}
function poolTask2() {
  const a = randInt(5, 30);
  const b = randInt(1, a);
  return { text: 'Было ' + a + ', ушли ' + b + '. Сколько осталось?', answer: a - b };
}
function poolTask3() {
  const p = randInt(2, 8);
  const k = randInt(2, 10);
  return { text: 'В каждой коробке ' + p + ' кг, коробок ' + k + '. Сколько всего?', answer: p * k };
}
function poolTask4() {
  const a = randInt(20, 200);
  const b = randInt(10, a);
  const c = randInt(2, 9);
  return { text: 'Было ' + a + ', взяли ' + b + ', разложили в ' + c + ' ящиков поровну. Сколько в одном?', answer: (a - b) / c };
}
function poolFrac() {
  const d = randInt(2, 8);
  const n = randInt(1, d - 1);
  return { text: 'Какая часть закрашена: ' + n + '/' + d + '?', answer: n / d };
}

// --- Сборка пула (N случайных из пула) --------------------------------------
function buildTasksFromPool(poolFn, n) {
  const pool = poolFn();
  if (!Array.isArray(pool)) return [pool];
  return shuffle(pool.slice()).slice(0, n);
}

// --- Глобальный список предметов (заполняется core.js) ----------------------
const SUBJECTS = [];
