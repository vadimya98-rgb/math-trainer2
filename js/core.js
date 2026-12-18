// ============================================================================
// core.js — ядро приложения: рендеринг, состояние, звук, навигация, service worker
// ============================================================================

'use strict';

// --- Состояние --------------------------------------------------------------
const state = {
  subject: null,   // 'math' | 'russian' | 'world'
  grade: null,     // 1..4
  topic: null,     // id темы
  tasks: [],       // массив заданий текущей темы
  idx: 0,          // индекс текущего задания
  soundOn: true,   // звук включён
  totalTasks: 5,   // заданий за раз
};

// --- Звук -------------------------------------------------------------------
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function beep(freq, dur, type = 'sine', vol = 0.15) {
  if (!state.soundOn) return;
  const o = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  o.type = type;
  o.frequency.value = freq;
  o.connect(g); g.connect(audioCtx.destination);
  g.gain.setValueAtTime(vol, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
  o.start(); o.stop(audioCtx.currentTime + dur);
}

function playCorrect()  { beep(523, 0.18); beep(659, 0.22, 'sine', 0.12); }
function playWrong()    { beep(165, 0.24, 'square', 0.10); beep(110, 0.30, 'square', 0.08); }
function playClick()    { beep(392, 0.10, 'triangle', 0.08); }
function playNext()     { beep(587, 0.14, 'triangle', 0.10); }

// --- Утилиты ----------------------------------------------------------------
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// --- Заголовок страницы (общий) ---------------------------------------------
function pageHeader(backTarget) {
  const h = el('header', 'page-header');
  const left = el('div', 'header-left');
  if (backTarget) {
    const btn = el('button', 'icon-btn', '←');
    btn.type = 'button';
    btn.addEventListener('click', () => { playClick(); backTarget(); });
    left.appendChild(btn);
  } else {
    left.appendChild(el('div', 'icon-btn'));
  }
  const title = el('div', 'app-title');
  title.appendChild(el('div', 'app-title-main', 'Тренажёр'));
  title.appendChild(el('div', 'app-title-sub', 'математика · русский · окружающий мир'));
  left.appendChild(title);
  const badge = el('button', 'sound-badge', '🔊 v19 · ПК');
  badge.type = 'button';
  badge.addEventListener('click', () => {
    state.soundOn = !state.soundOn;
    badge.textContent = state.soundOn ? '🔊 v19 · ПК' : '🔈 v19 · ПК';
    if (state.soundOn) playClick();
  });
  h.appendChild(left); h.appendChild(badge);
  return h;
}

// --- Рендер: обложка --------------------------------------------------------
function renderCover() {
  state.subject = null; state.grade = null; state.topic = null;
  const page = el('main', 'page');
  const inner = el('div', 'page-inner');
  inner.classList.add('cover');
  inner.appendChild(el('h1', null, 'Выбери предмет'));

  const grid = el('div', 'subject-grid');
  for (const subj of SUBJECTS) {
    const card = el('button', 'subject-card');
    card.type = 'button';
    card.style.setProperty('--accent', subj.color);
    card.appendChild(el('div', 'subject-card-emoji', subj.icon));
    card.appendChild(el('div', 'subject-card-name', subj.name));
    card.appendChild(el('div', 'subject-card-sub', subj.sub));
    card.addEventListener('click', () => { playClick(); renderSubject(subj.id); });
    grid.appendChild(card);
  }
  inner.appendChild(grid);
  page.appendChild(pageHeader(null));
  page.appendChild(inner);
  document.body.appendChild(page);
  setPageNumber('');
  applyPaperStyle(false);
}

// --- Рендер: предмет (выбор класса) ----------------------------------------
function renderSubject(subjectId) {
  state.subject = subjectId;
  state.grade = null; state.topic = null;
  const subj = SUBJECTS.find(s => s.id === subjectId);
  const page = el('main', 'page');
  const inner = el('div', 'page-inner');
  inner.appendChild(el('h2', null, subj.name));
  inner.appendChild(el('p', 'muted', 'Выбери класс'));

  const list = el('div', 'grade-list');
  [1, 2, 3, 4].map(g => {
    const btn = el('button', 'grade-btn');
    btn.type = 'button';
    btn.textContent = g + ' класс';
    btn.addEventListener('click', () => { playClick(); renderGrade(g); });
    list.appendChild(btn);
  });
  inner.appendChild(list);
  page.appendChild(pageHeader(renderCover));
  page.appendChild(inner);
  document.body.appendChild(page);
  setPageNumber('');
  applyPaperStyle(true);
}

// --- Рендер: темы выбранного класса ----------------------------------------
function renderTopics(grade) {
  state.grade = grade;
  state.topic = null;
  const subj = SUBJECTS.find(s => s.id === state.subject);
  const page = el('main', 'page');
  const inner = el('div', 'page-inner');
  inner.appendChild(el('h2', null, subj.name + ' · ' + grade + ' класс'));
  inner.appendChild(el('p', 'muted', 'Выбери тему'));

  const topics = TOPICS_BY_SUBJECT[state.subject][state.grade] || [];
  const list = el('div', 'topic-list');
  for (const t of topics) {
    const btn = el('button', 'topic-btn');
    btn.type = 'button';
    const row = el('div', 'topic-row');
    row.appendChild(el('span', 'topic-icon', t.icon));
    row.appendChild(el('span', 'topic-name', t.name));
    btn.appendChild(row);
    btn.appendChild(el('div', 'topic-count', t.pool ? 'задачи' : 'примеры'));
    btn.addEventListener('click', () => { playClick(); renderExercise(t.id); });
    list.appendChild(btn);
  }
  inner.appendChild(list);
  page.appendChild(pageHeader(() => renderSubject(state.subject)));
  page.appendChild(inner);
  document.body.appendChild(page);
  setPageNumber('');
  applyPaperStyle(true);
}

// --- Рендер: упражнение ----------------------------------------------------
function renderExercise(topicId) {
  state.topic = topicId;
  const subj = SUBJECTS.find(s => s.id === state.subject);
  const topic = (TOPICS_BY_SUBJECT[state.subject][state.grade] || []).find(t => t.id === topicId);
  if (!topic) { renderTopics(state.grade); return; }

  // собираем задания
  if (topic.pool) {
    state.tasks = buildTasksFromPool(topic.pool, state.totalTasks);
  } else if (topic.gen) {
    state.tasks = [];
    for (let i = 0; i < state.totalTasks; i++) state.tasks.push(topic.gen());
  } else {
    state.tasks = [];
  }
  state.idx = 0;

  const page = el('main', 'page');
  const inner = el('div', 'page-inner');
  inner.appendChild(el('h2', null, subj.name + ' · ' + state.grade + ' класс'));
  inner.appendChild(el('p', 'muted', topic.name));

  const wrap = el('div', 'exercise-wrap');
  inner.appendChild(wrap);

  const actions = el('div', 'page-actions');
  const nextBtn = el('button', 'btn', 'Далее');
  nextBtn.type = 'button';
  nextBtn.addEventListener('click', () => {
    playNext();
    state.idx++;
    if (state.idx >= state.tasks.length) { renderResult(); }
    else { renderExercise(state.topic); }
  });
  actions.appendChild(nextBtn);
  inner.appendChild(actions);

  page.appendChild(pageHeader(() => renderTopics(state.grade)));
  page.appendChild(inner);
  document.body.appendChild(page);
  setPageNumber((state.idx + 1) + ' / ' + state.tasks.length);
  applyPaperStyle(state.subject === 'russian');

  if (state.tasks.length === 0) {
    wrap.appendChild(el('p', 'muted', 'Заданий по этой теме пока нет.'));
    nextBtn.disabled = true;
    return;
  }
  drawTask(wrap, state.tasks[state.idx], nextBtn);
}

// --- Отрисовка одного задания ----------------------------------------------
function drawTask(wrap, task, nextBtn) {
  wrap.innerHTML = '';
  const isMath = state.subject === 'math';
  if (isMath) onCheckMath(wrap, task, nextBtn);
  else       onCheckChoice(wrap, task, nextBtn);
}

function onCheckMath(wrap, task, nextBtn) {
  const q = el('p', 'task-text', task.text);
  wrap.appendChild(q);
  const input = el('input', 'answer-input');
  input.type = 'text';
  input.inputMode = 'decimal';
  input.autofocus = true;
  input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
  wrap.appendChild(input);

  const err = el('p', 'task-error');
  wrap.appendChild(err);

  const btn = el('button', 'btn', 'Проверить');
  btn.type = 'button';
  btn.addEventListener('click', () => check());
  wrap.appendChild(btn);

  input.focus();

  function check() {
    const raw = input.value.trim().replace(/,/g, '.');
    if (raw === '') { err.textContent = 'Введи ответ.'; return; }
    const v = Number(raw);
    if (!isFinite(v)) { err.textContent = 'Это не число.'; return; }
    if (Math.abs(v - task.answer) < 1e-9) {
      err.textContent = 'Верно! 👍';
      err.className = 'task-correct';
      playCorrect();
      nextBtn.disabled = false;
    } else {
      err.textContent = 'Неверно, попробуй ещё.';
      err.className = 'task-error';
      playWrong();
      nextBtn.disabled = true;
    }
  }
  nextBtn.disabled = true;
}

function onCheckChoice(wrap, task, nextBtn) {
  const q = el('p', 'task-text', task.text);
  wrap.appendChild(q);
  const opts = el('div', 'choice-options');
  for (let i = 0; i < task.options.length; i++) {
    const b = el('button', 'choice-btn');
    b.type = 'button';
    b.textContent = task.options[i];
    b.addEventListener('click', () => {
      const all = opts.querySelectorAll('.choice-btn');
      for (const x of all) { x.disabled = true; x.classList.remove('choice-wrong'); }
      if (i === task.correctIndex) {
        b.classList.add('choice-correct');
        playCorrect();
        nextBtn.disabled = false;
      } else {
        b.classList.add('choice-wrong');
        playWrong();
        nextBtn.disabled = true;
      }
    });
    opts.appendChild(b);
  }
  wrap.appendChild(opts);
  nextBtn.disabled = true;
}

// --- Результат --------------------------------------------------------------
function renderResult() {
  const subj = SUBJECTS.find(s => s.id === state.subject);
  const page = el('main', 'page');
  const inner = el('div', 'page-inner');
  inner.classList.add('cover');
  inner.appendChild(el('h2', null, 'Готово!'));
  inner.appendChild(el('p', 'muted', subj.name + ' · ' + state.grade + ' класс'));

  const box = el('div', 'result-box');
  box.appendChild(el('div', 'result-score', state.tasks.length + ' заданий'));
  box.appendChild(el('div', 'result-note', 'Нажми «Ещё раз», чтобы повторить.'));
  inner.appendChild(box);

  const actions = el('div', 'page-actions');
  const again = el('button', 'btn', 'Ещё раз');
  again.type = 'button';
  again.addEventListener('click', () => { playClick(); renderExercise(state.topic); });
  actions.appendChild(again);
  const home = el('button', 'btn btn-secondary', 'На главную');
  home.type = 'button';
  home.addEventListener('click', () => { playClick(); renderCover(); });
  actions.appendChild(home);
  inner.appendChild(actions);

  page.appendChild(pageHeader(renderCover));
  page.appendChild(inner);
  document.body.appendChild(page);
  setPageNumber('');
  applyPaperStyle(false);
}

// --- Разлиновка (тетрадный фон) --------------------------------------------
function applyPaperStyle(ruled) {
  const page = document.querySelector('main.page');
  if (!page) return;
  if (ruled) page.classList.add('ruled');
  else       page.classList.remove('ruled');
}

// --- Номер страницы (подвал) -----------------------------------------------
function setPageNumber(text) {
  let bar = document.querySelector('.page-number-bar');
  if (!bar) {
    bar = el('div', 'page-number-bar');
    document.body.appendChild(bar);
  }
  bar.textContent = text;
}

// --- Сборка тем по предметам (заполняется после загрузки предметов) --------
const TOPICS_BY_SUBJECT = {};

// --- Service worker ---------------------------------------------------------
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').then(() => {
    navigator.serviceWorker.addEventListener('message', e => {
      if (e.data && e.data.type === 'CACHE_UPDATED') {
        const badge = document.querySelector('.sound-badge');
        if (badge && e.data.version) badge.textContent = '🔊 v' + e.data.version + ' · ПК';
      }
    });
  });
}

// --- Старт ------------------------------------------------------------------
function start() {
  renderCover();
}
window.addEventListener('load', start);
