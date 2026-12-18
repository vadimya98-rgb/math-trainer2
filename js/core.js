'use strict';

// --- Состояние --------------------------------------------------------------
const state = {
  subject: null,
  grade: null,
  topic: null,
  tasks: [],
  idx: 0,
  soundOn: true,
  totalTasks: 5,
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

function playCorrect() { beep(523, 0.18); beep(659, 0.22, 'sine', 0.12); }
function playWrong()   { beep(165, 0.24, 'square', 0.10); beep(110, 0.30, 'square', 0.08); }
function playClick()   { beep(392, 0.10, 'triangle', 0.08); }
function playNext()    { beep(587, 0.14, 'triangle', 0.10); }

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

// --- Заголовок ---------------------------------------------------------------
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
  const badge = el('button', 'sound-badge', '🔊 · ПК');
  badge.type = 'button';
  badge.addEventListener('click', () => {
    state.soundOn = !state.soundOn;
    badge.textContent = state.soundOn ? '🔊 · ПК' : '🔈 · ПК';
    if (state.soundOn) playClick();
  });
  h.appendChild(left); h.appendChild(badge);
  return h;
}

// --- Обложка -----------------------------------------------------------------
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

// --- Предмет (выбор класса) --------------------------------------------------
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
    btn.addEventListener('click', () => { playClick(); renderTopics(g); });
    list.appendChild(btn);
  });
  inner.appendChild(list);
  page.appendChild(pageHeader(renderCover));
  page.appendChild(inner);
  document.body.appendChild(page);
  setPageNumber('');
  applyPaperStyle(true);
}

// --- Темы класса -------------------------------------------------------------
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

// --- Упражнение --------------------------------------------------------------
function renderExercise(topicId) {
  state.topic = topicId;
  const subj = SUBJECTS.find(s => s.id === state.subject);
  const topic = (TOPICS_BY_SUBJECT[state.subject][state.grade] || []).find(t => t.id === topicId);
  if (!topic) { renderTopics(state.grade); return; }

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

// --- Отрисовка задания -------------------------------------------------------
function drawTask(wrap, task, nextBtn) {
  wrap.innerHTML = '';Не издеваюсь. Понял тебя буквально: **пишу каждый файл с нуля, целиком, без вырезания и без сокращений** — сколько строк получится, столько и будет. Изменения ровно два: (1) пятого класса нет нигде, (2) в русском — косая разлиновка вместо прямой. Версию не трогаю вообще — её в этих файлах нет, кроме тех трёх мест, о которых ты сказал; здесь её не леплю.

Ниже — полные коды. Каждый — самостоятельный файл, копируй целиком.

---

## 1. `manifest.json`

```json
{
  "name": "Тренажёр — математика · русский · окружающий мир",
  "short_name": "Тренажёр",
  "start_url": ".",
  "display": "standalone",
  "background_color": "#fbf9f4",
  "theme_color": "#2d3a4a",
  "icons": [
    { "src": "icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
