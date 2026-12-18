'use strict';

// --- Предмет -----------------------------------------------------------------
window.RUSSIAN_SUBJECT = {
  id: 'russian',
  name: 'Русский язык',
  icon: '📝',
  sub: 'орфограммы · разбор · части речи',
  color: '#b2582f',
  topics: {
    1: [
      { id: 'alphabet', name: 'Алфавит',               icon: '🔤', pool: poolAlphabet },
      { id: 'vowel',    name: 'Гласные и согласные',   icon: '🔊', pool: poolVowel },
      { id: 'stress',   name: 'Ударение',              icon: '🔉', pool: poolStress },
      { id: 'softsign', name: 'Ь — мягкий знак',       icon: '🖋️', pool: poolSoftSign },
      { id: 'cap',      name: 'Большая буква',         icon: '🔠', pool: poolCapital },
    ],
    2: [
      { id: 'zhish',    name: 'ЖИ-ШИ, ЧА-ЩА, ЧУ-ЩУ', icon: '🦔', pool: poolZhiShi },
      { id: 'cha',      name: 'ЧА-ЩА, ЧУ-ЩУ',        icon: '🍵', pool: poolCha },
      { id: 'double',   name: 'Двойные согласные',    icon: '📚', pool: poolDouble },
      { id: 'question', name: 'Вопросы кто? / что?', icon: '❓', pool: poolQuestion },
      { id: 'synonym',  name: 'Синонимы',            icon: '🗣️', pool: poolSynonym },
    ],
    3: [
      { id: 'case',     name: 'Падежи',              icon: '📖', pool: poolCase },
      { id: 'noun',     name: 'Имя существительное', icon: '📘', pool: poolNoun },
      { id: 'verb',     name: 'Глагол',              icon: '🏃', pool: poolVerb },
      { id: 'adj',      name: 'Имя прилагательное',  icon: '🎨', pool: poolAdj },
      { id: 'root',     name: 'Корень слова',        icon: '🌱', pool: poolRoot },
    ],
    4: [
      { id: 'spelling', name: 'Словарные слова',     icon: '📓', pool: poolSpelling },
      { id: 'prefix',   name: 'Приставки',           icon: '➕', pool: poolPrefix },
      { id: 'suffix',   name: 'Суффиксы',            icon: '✂️', pool: poolSuffix },
      { id: 'homonym',  name: 'Омонимы',             icon: '🪞', pool: poolHomonym },
      { id: 'type',     name: 'Типы текстов',        icon: '📄', pool: poolType },
    ],
  },
};

// --- Пулы заданий ------------------------------------------------------------
function poolAlphabet() {
  return [
    { text: 'Сколько букв в русском алфавите?', options: ['31', '32', '33', '34'], correctIndex: 2 },
    { text: 'Первая буква алфавита?',            options: ['Б', 'А', 'В', 'Г'],   correctIndex: 1 },
    { text: 'Последняя буква алфавита?',         options: ['Ю', 'Я', 'Э', 'Ы'],   correctIndex: 1 },
  ];
}
function poolVowel() {
  return [
    { text: 'Сколько гласных букв?',     options: ['5', '6', '10', '8'],   correctIndex: 2 },
    { text: 'Какая буква гласная?',      options: ['К', 'М', 'А', 'Т'],    correctIndex: 2 },
    { text: 'Какая буква согласная?',    options: ['О', 'У', 'С', 'И'],    correctIndex: 2 },
  ];
}
function poolStress() {
  return [
    { text: 'Куда падает ударение: МА́МА?', options: ['на 1-й слог', 'на 2-й слог', 'нет ударения'], correctIndex: 0 },
    { text: 'Куда падает ударение: ЗИМА́?',  options: ['на 1-й слог', 'на 2-й слог', 'нет ударения'], correctIndex: 1 },
  ];
}
function poolSoftSign() {
  return [
    { text: 'В каком слове есть Ь?', options: ['угол', 'уголь', 'укол', 'узор'], correctIndex: 1 },
    { text: 'Какой знак смягчает?',  options: ['Ъ', 'Ь', 'Й', 'Щ'],              correctIndex: 1 },
  ];
}
function poolCapital() {
  return [
    { text: 'Какое слово с большой буквы?', options: ['москва', 'Москва', 'дом', 'кот'], correctIndex: 1 },
    { text: 'Имена людей пишутся…',         options: ['с маленькой', 'с большой', 'как хочешь'], correctIndex: 1 },
  ];
}
function poolZhiShi() {
  return [
    { text: 'Как правильно?',  options: ['жыраф', 'жираф', 'жырафь', 'жираф'],  correctIndex: 1 },
    { text: 'Как правильно?',  options: ['чяй', 'чай', 'щяй', 'тяй'],           correctIndex: 1 },
    { text: 'Как правильно?',  options: ['чюдо', 'чудо', 'щюдо', 'тюдо'],       correctIndex: 1 },
  ];
}
function poolCha() {
  return [
    { text: 'Как правильно?', options: ['чяшка', 'чашка', 'щяшка', 'тяшка'], correctIndex: 1 },
    { text: 'Как правильно?', options: ['чюдо', 'чудо', 'щюдо', 'тудо'],    correctIndex: 1 },
  ];
}
function poolDouble() {
  return [
    { text: 'В каком слове двойная согласная?', options: ['суббота', 'субота', 'субота', 'субббота'], correctIndex: 0 },
    { text: 'В каком слове двойная согласная?', options: ['класс', 'клас', 'клась', 'класc'],         correctIndex: 0 },
  ];
}
function poolQuestion() {
  return [
    { text: 'Кто? — …',  options: ['стол', 'кот', 'дом', 'мяч'],   correctIndex: 1 },
    { text: 'Что? — …',  options: ['собака', 'кошка', 'книга', 'мальчик'], correctIndex: 2 },
  ];
}
function poolSynonym() {
  return [
    { text: 'Синоним к слову «большой»?', options: ['маленький', 'огромный', 'узкий', 'тихий'], correctIndex: 1 },
    { text: 'Синоним к слову «грустный»?', options: ['весёлый', 'печальный', 'быстрый', 'светлый'], correctIndex: 1 },
  ];
}
function poolCase() {
  return [
    { text: 'Первый падеж?',  options: ['Родительный', 'Именительный', 'Дательный', 'Винительный'], correctIndex: 1 },
    { text: 'Какой падеж отвечает на «кем? чем?»?', options: ['Именительный', 'Творительный', 'Предложный', 'Родительный'], correctIndex: 1 },
  ];
}
function poolNoun() {
  return [
    { text: 'Имя существительное — это…', options: ['признак', 'предмет', 'действие', 'число'], correctIndex: 1 },
    { text: 'Что из этого — существительное?', options: ['красный', 'бежать', 'стол', 'быстро'], correctIndex: 2 },
  ];
}
function poolVerb() {
  return [
    { text: 'Глагол обозначает…', options: ['предмет', 'действие', 'признак', 'число'], correctIndex: 1 },
    { text: 'Что из этого — глагол?', options: ['дом', 'прыгать', 'синий', 'тихо'], correctIndex: 1 },
  ];
}
function poolAdj() {
  return [
    { text: 'Имя прилагательное обозначает…', options: ['предмет', 'признак', 'действие', 'место'], correctIndex: 1 },
    { text: 'Что из этого — прилагательное?', options: ['кот', 'пушистый', 'спать', 'на'], correctIndex: 1 },
  ];
}
function poolRoot() {
  return [
    { text: 'Общая часть родственных слов — это…', options: ['приставка', 'корень', 'окончание', 'суффикс'], correctIndex: 1 },
    { text: 'В каком слове корень -ЛЕС-?', options: ['лесник', 'лиса', 'лист', 'лесной'], correctIndex: 1 },
  ];
}
function poolSpelling() {
  return [
    { text: 'Как правильно?', options: ['кАрова', 'кОрова', 'карова', 'корава'], correctIndex: 1 },
    { text: 'Как правильно?', options: ['сОбака', 'сАбака', 'собака', 'сабака'], correctIndex: 2 },
  ];
}
function poolPrefix() {
  return [
    { text: 'Приставка стоит…', options: ['после корня', 'перед корнем', 'в конце слова', 'в середине'], correctIndex: 1 },
    { text: 'В слове «ПРИшёл» приставка…', options: ['-шёл', 'при-', 'приш-', 'ёл'], correctIndex: 1 },
  ];
}
function poolSuffix() {
  return [
    { text: 'Суффикс стоит…', options: ['перед корнем', 'после корня', 'в начале', 'отдельно'], correctIndex: 1 },
    { text: 'В слове «котИК» суффикс…', options: ['кот-', '-ик', 'коти-', '-к'], correctIndex: 1 },
  ];
}
function poolHomonym() {
  return [
    { text: 'Омонимы — это слова…', options: ['одинаковые по смыслу', 'одинаковые по звучанию, разные по смыслу', 'противоположные', 'родственные'], correctIndex: 1 },
    { text: 'Пример омонима:', options: ['ключ (дверной / родник)', 'большой / огромный', 'кот / кошка', 'идти / бежать'], correctIndex: 0 },
  ];
}
function poolType() {
  return [
    { text: 'Текст-рассуждение отвечает на…', options: ['что произошло?', 'почему?', 'какой предмет?', 'сколько?'], correctIndex: 1 },
    { text: 'Текст-повествование — это…', options: ['описание', 'рассказ о событиях', 'доказательство', 'список'], correctIndex: 1 },
  ];
}

// --- Сборка пула -------------------------------------------------------------
function buildTasksFromPool(poolFn, n) {
  const pool = poolFn();
  if (!Array.isArray(pool)) return [pool];
  return shuffle(pool.slice()).slice(0, n);
}
