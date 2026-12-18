// ============================================================================
// core.js — ядро приложения · v20
// ============================================================================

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
  const badge = el('button', 'sound-badge', '🔊 v20 · ПК');
  badge.type = 'button';
  badge.addEventListener('click', () => {
    state.soundOn = !state.soundOn;
    badge.textContent = state.soundOn ? '🔊 v20 · ПК' : '🔈 v20 · ПК';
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
