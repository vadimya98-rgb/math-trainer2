'use strict';

// --- Предмет -----------------------------------------------------------------
window.WORLD_SUBJECT = {
  id: 'world',
  name: 'Окружающий мир',
  icon: '🌍',
  sub: 'природа · человек · общество',
  color: '#3f8b5f',
  topics: {
    1: [
      { id: 'seasons',   name: 'Времена года',      icon: '🌦️', pool: poolSeasons },
      { id: 'animals',   name: 'Дикие и домашние',  icon: '🐾', pool: poolAnimals },
      { id: 'plants',    name: 'Растения',          icon: '🌿', pool: poolPlants },
      { id: 'senses',    name: 'Органы чувств',     icon: '👁️', pool: poolSenses },
      { id: 'family',    name: 'Семья',             icon: '👨‍👩‍👧', pool: poolFamily },
    ],
    2: [
      { id: 'city',      name: 'Город и село',      icon: '🏙️', pool: poolCity },
      { id: 'transport', name: 'Транспорт',         icon: '🚗', pool: poolTransport },
      { id: 'weather',   name: 'Погода и явления',  icon: '🌧️', pool: poolWeather },
      { id: 'body',      name: 'Тело человека',     icon: '🧍', pool: poolBody },
      { id: 'map',       name: 'Стороны света',     icon: '🧭', pool: poolMap },
    ],
    3: [
      { id: 'water',     name: 'Вода и её состояния', icon: '💧', pool: poolWater },
      { id: 'air',       name: 'Воздух и ветер',      icon: '💨', pool: poolAir },
      { id: 'soil',      name: 'Почва и камни',       icon: '🪨', pool: poolSoil },
      { id: 'kitchen',   name: 'Полезные ископаемые', icon: '⛏️', pool: poolKitchen },
      { id: 'rights',    name: 'Права ребёнка',       icon: '📜', pool: poolRights },
    ],
    4: [
      { id: 'region',    name: 'Мой край',            icon: '🏞️', pool: poolRegion },
      { id: 'history',   name: 'История России',      icon: '🏛️', pool: poolHistory },
      { id: 'state',     name: 'Государство',         icon: '🏳️', pool: poolState },
      { id: 'ecosystem', name: 'Природные зоны',      icon: '🌾', pool: poolEcosystem },
      { id: 'health',    name: 'Здоровье',            icon: '🍎', pool: poolHealth },
    ],
  },
};

// --- Пулы заданий ------------------------------------------------------------
function poolSeasons() {
  return [
    { text: 'Сколько времён года?', options: ['3', '4', '5', '6'], correctIndex: 1 },
    { text: 'Какое время года после зимы?', options: ['лето', 'осень', 'весна', 'зима'], correctIndex: 2 },
    { text: 'Что бывает летом?', options: ['снег', 'жара', 'листопад', 'лёд'], correctIndex: 1 },
  ];
}
function poolAnimals() {
  return [
    { text: 'Кто из них домашний?', options: ['лиса', 'корова', 'волк', 'медведь'], correctIndex: 1 },
    { text: 'Кто из них дикий?',   options: ['кошка', 'собака', 'заяц', 'курица'],  correctIndex: 2 },
  ];
}
function poolPlants() {
  return [
    { text: 'Что нужно растению для роста?', options: ['вода и свет', 'только вода', 'только темнота', 'камни'], correctIndex: 0 },
    { text: 'Какой орган растения зелёный?', options: ['корень', 'лист', 'цветок', 'плод'], correctIndex: 1 },
  ];
}
function poolSenses() {
  return [
    { text: 'Чем мы видим?',  options: ['уши', 'глаза', 'нос', 'руки'],   correctIndex: 1 },
    { text: 'Чем мы слышим?', options: ['глаза', 'уши', 'язык', 'кожа'],   correctIndex: 1 },
    { text: 'Чем мы нюхаем?', options: ['нос', 'ухо', 'палец', 'локоть'],  correctIndex: 0 },
  ];
}
function poolFamily() {
  return [
    { text: 'Кто входит в семью?', options: ['только мама', 'родные люди', 'только соседи', 'никто'], correctIndex: 1 },
    { text: 'Как зовут маму твоей мамы?', options: ['тётя', 'бабушка', 'сестра', 'внучка'], correctIndex: 1 },
  ];
}
function poolCity() {
  return [
    { text: 'Где больше домов и улиц?', options: ['в селе', 'в городе', 'в лесу', 'на реке'], correctIndex: 1 },
    { text: 'Где выращивают хлеб?', options: ['в городе', 'в селе', 'в метро', 'в школе'], correctIndex: 1 },
  ];
}
function poolTransport() {
  return [
    { text: 'Что летает?',  options: ['автобус', 'самолёт', 'поезд', 'лодка'], correctIndex: 1 },
    { text: 'Что плывёт?',  options: ['машина', 'корабль', 'велосипед', 'трамвай'], correctIndex: 1 },
  ];
}
function poolWeather() {
  return [
    { text: 'Что такое дождь?', options: ['вода с неба', 'снег', 'ветер', 'туман'], correctIndex: 0 },
    { text: 'Когда бывает радуга?', options: ['после дождя', 'ночью', 'в мороз', 'в комнате'], correctIndex: 0 },
  ];
}
function poolBody() {
  return [
    { text: 'Сколько ног у человека?', options: ['1', '2', '3', '4'], correctIndex: 1 },
    { text: 'Что качает кровь?', options: ['лёгкие', 'сердце', 'желудок', 'рука'], correctIndex: 1 },
  ];
}
function poolMap() {
  return [
    { text: 'Где восходит солнце?', options: ['на западе', 'на востоке', 'на севере', 'на юге'], correctIndex: 1 },
    { text: 'Какой прибор показывает стороны света?', options: ['часы', 'компас', 'термометр', 'весы'], correctIndex: 1 },
  ];
}
function poolWater() {
  return [
    { text: 'В каком состоянии вода в реке?', options: ['лёд', 'жидком', 'пар', 'снег'], correctIndex: 1 },
    { text: 'Что такое лёд?', options: ['вода в твёрдом виде', 'пар', 'тёплая вода', 'сок'], correctIndex: 0 },
  ];
}
function poolAir() {
  return [
    { text: 'Чем мы дышим?', options: ['водой', 'воздухом', 'песком', 'огнём'], correctIndex: 1 },
    { text: 'Что такое ветер?', options: ['движение воздуха', 'дождь', 'снег', 'туман'], correctIndex: 0 },
  ];
}
function poolSoil() {
  return [
    { text: 'Где растут растения?', options: ['в почве', 'в воде', 'в огне', 'в стекле'], correctIndex: 0 },
    { text: 'Что такое песок?', options: ['камни, мелкие', 'вода', 'воздух', 'трава'], correctIndex: 0 },
  ];
}
function poolKitchen() {
  return [
    { text: 'Что добывают из земли?', options: ['нефть', 'воду из крана', 'молоко', 'бумагу'], correctIndex: 0 },
    { text: 'Поваренная соль — это…', options: ['полезное ископаемое', 'растение', 'животное', 'машина'], correctIndex: 0 },
  ];
}
function poolRights() {
  return [
    { text: 'У каждого ребёнка есть право на…', options: ['игру и учёбу', 'только игру', 'ничего', 'сон весь день'], correctIndex: 0 },
    { text: 'Кто защищает права детей?', options: ['никто', 'государство и семья', 'только школа', 'только врач'], correctIndex: 1 },
  ];
}
function poolRegion() {
  return [
    { text: 'Как называется место, где ты живёшь?', options: ['край / область / город', 'океан', 'пустыня', 'луна'], correctIndex: 0 },
    { text: 'Что есть в твоём крае?', options: ['свой флаг и герб', 'ничего', 'только снег', 'только море'], correctIndex: 0 },
  ];
}
function poolHistory() {
  return [
    { text: 'Столица России?', options: ['Париж', 'Москва', 'Лондон', 'Берлин'], correctIndex: 1 },
    { text: 'Кто основал Санкт-Петербург?', options: ['Иван Грозный', 'Пётр I', 'Александр Пушкин', 'Юрий Гагарин'], correctIndex: 1 },
  ];
}
function poolState() {
  return [
    { text: 'Как называется наша страна?', options: ['Россия', 'Франция', 'Китай', 'Бразилия'], correctIndex: 0 },
    { text: 'Что изображено на гербе России?', options: ['двуглавый орёл', 'лев', 'дракон', 'медведь'], correctIndex: 0 },
  ];
}
function poolEcosystem() {
  return [
    { text: 'Где живут верблюды?', options: ['в пустыне', 'в тайге', 'в тундре', 'в море'], correctIndex: 0 },
    { text: 'Где растут ели и кедры?', options: ['в пустыне', 'в тайге', 'в степи', 'во льдах'], correctIndex: 1 },
  ];
}
function poolHealth() {
  return [
    { text: 'Что полезно для здоровья?', options: ['мыть руки', 'не спать', 'есть снег', 'не двигаться'], correctIndex: 0 },
    { text: 'Сколько раз в день чистить зубы?', options: ['1', '2', '0', '10'], correctIndex: 1 },
  ];
}

// --- Сборка пула -------------------------------------------------------------
function buildTasksFromPool(poolFn, n) {
  const pool = poolFn();
  if (!Array.isArray(pool)) return [pool];
  return shuffle(pool.slice()).slice(0, n);
}
