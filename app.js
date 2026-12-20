const STORAGE_KEY = 'focus-music:result';

const ORDER = [
  'lofi',
  'ambient',
  'classical',
  'electronic',
  'cinematic',
  'jazz',
  'noise',
  'nature',
  'upbeat',
  'foreign',
];

const QUESTIONS = [
  {
    id: 'task',
    step: 'Задача',
    title: 'Какая у вас сейчас задача?',
    options: [
      {
        id: 'complex',
        label: 'Сложная работа',
        weights: { classical: 3, ambient: 3, lofi: 2, noise: 1 },
        reason: 'Для сложной работы — спокойная музыка без слов.',
      },
      {
        id: 'routine',
        label: 'Простая/рутинная работа',
        weights: { lofi: 3, electronic: 3, upbeat: 1 },
        reason: 'Для рутины нужен ритм, чтобы не заскучать.',
      },
      {
        id: 'creative',
        label: 'Творческая задача',
        weights: { foreign: 3, cinematic: 2, jazz: 2, lofi: 1 },
        reason: 'Для творчества — музыка с настроением.',
      },
      {
        id: 'texts',
        label: 'Пишу или слушаю тексты',
        weights: {},
        reason: 'При работе с текстом музыка мешает — лучше ровный шум.',
      },
    ],
  },
  {
    id: 'vocal',
    step: 'Вокал',
    title: 'Как вы относитесь к вокалу в музыке?',
    options: [
      {
        id: 'none',
        label: 'Только без слов — вокал мешает',
        weights: { ambient: 1, classical: 1, lofi: 1, noise: 1 },
        reason: 'Песни со словами вас сбивают — их здесь нет.',
      },
      {
        id: 'foreign',
        label: 'Можно на незнакомом языке',
        weights: { foreign: 3, jazz: 1 },
        reason: 'Песни на незнакомом языке не отвлекают.',
      },
      {
        id: 'ok',
        label: 'Вокал не мешает',
        weights: { upbeat: 3, foreign: 1 },
        reason: 'Песни со словами вам не мешают.',
      },
    ],
  },
  {
    id: 'tempo',
    step: 'Темп',
    title: 'Какой темп и ритм вам сейчас комфортнее?',
    options: [
      {
        id: 'slow',
        label: 'Медленно и ровно — спокойствие',
        weights: { classical: 3, ambient: 2, cinematic: 1 },
        reason: 'Медленный темп помогает работать спокойно.',
      },
      {
        id: 'medium',
        label: 'Средний темп — лёгкая бодрость',
        weights: { lofi: 3, jazz: 1, foreign: 1 },
        reason: 'Средний темп бодрит, но не отвлекает.',
      },
      {
        id: 'fast',
        label: 'Быстро и ритмично — энергия',
        weights: { electronic: 3, upbeat: 2 },
        reason: 'Быстрый ритм добавит энергии.',
      },
      {
        id: 'none',
        label: 'Без ритма вообще — только шум',
        weights: { noise: 3, nature: 3, ambient: 1 },
        reason: 'Ровный звук без ритма заглушает всё вокруг.',
      },
    ],
  },
  {
    id: 'place',
    step: 'Место',
    title: 'Где вы сейчас работаете?',
    options: [
      {
        id: 'home-quiet',
        label: 'Дома в тишине',
        weights: { ambient: 3, classical: 1, lofi: 1 },
        reason: 'Дома тихо — хватит негромкой музыки.',
      },
      {
        id: 'home-noise',
        label: 'Дома, но есть бытовой шум (семья, ремонт, улица)',
        weights: { noise: 2, lofi: 2 },
        reason: 'Мягкий шум заглушит домашние звуки.',
      },
      {
        id: 'office',
        label: 'В офисе / коворкинге / библиотеке',
        weights: { lofi: 3, ambient: 2, noise: 1 },
        reason: 'Ровный фон отгородит от людей вокруг.',
      },
      {
        id: 'public',
        label: 'В общественном месте',
        weights: { noise: 3, electronic: 3 },
        reason: 'Плотный звук перекроет шум вокруг.',
      },
    ],
  },
  {
    id: 'sensitivity',
    step: 'Чувствительность',
    title: 'Насколько хорошо вы переносите внешние стимулы?',
    options: [
      {
        id: 'high',
        label: 'Очень чувствителен(на) — легко отвлекаюсь',
        weights: { noise: 4, ambient: 1 },
        reason: 'Вас легко отвлечь — помогут ровный шум и тихая громкость.',
      },
      {
        id: 'medium',
        label: 'Средне — иногда отвлекаюсь, но справляюсь',
        weights: {},
        reason: 'Вы хорошо держите внимание.',
      },
      {
        id: 'need-bg',
        label: 'Мне нужен фон — тишина давит',
        weights: { nature: 2, noise: 1 },
        reason: 'Тишина давит — добавьте звук дождя или кафе.',
      },
      {
        id: 'rich',
        label: 'Люблю насыщенный звук — без музыки не работаю',
        weights: { electronic: 2, upbeat: 2, foreign: 1 },
        reason: 'Вы любите насыщенный звук.',
      },
    ],
  },
];

const CATALOG = {
  lofi: {
    id: 'lofi',
    name: 'Спокойные биты для работы',
    style: 'Спокойная музыка с мягким ритмом',
    tags: ['без слов', 'мягкий бит', 'неторопливо'],
    about:
      'Неспешный ритм и тёплый звук без резких поворотов. Музыка задаёт темп работе и не отвлекает.',
    tip: 'Поставьте на повтор и не переключайте треки вручную — так мозг быстрее привыкнет к фону.',
    tracks: [
      { artist: 'Nujabes', title: 'Aruarian Dance' },
      { artist: 'Nujabes', title: 'Feather' },
      { artist: 'Jinsang', title: 'Affection' },
      { artist: 'idealism', title: 'Both of Us' },
      { artist: 'Kupla', title: 'Owls of the Night' },
      { artist: 'Tomppabeats', title: 'Monday Loop' },
      { artist: 'Philanthrope', title: 'Clouds' },
      { artist: 'Saib', title: 'Sakura Trees' },
    ],
  },
  ambient: {
    id: 'ambient',
    name: 'Фоновая музыка для глубокой работы',
    style: 'Тихая фоновая музыка',
    tags: ['без слов', 'без ритма', 'долгие звуки'],
    about:
      'Протяжные звуки без чёткого ритма создают ровное звуковое пространство. Оно не требует внимания и помогает надолго погрузиться в задачу.',
    tip: 'Слушайте тихо — такая музыка лучше работает, когда её почти не замечаешь.',
    tracks: [
      { artist: 'Brian Eno', title: 'An Ending (Ascent)' },
      { artist: 'Brian Eno', title: '1/1' },
      { artist: 'Marconi Union', title: 'Weightless' },
      { artist: 'Stars of the Lid', title: 'Requiem for Dying Mothers' },
      { artist: 'Ólafur Arnalds', title: 'Saman' },
      { artist: 'Jon Hopkins', title: 'Abandon Window' },
      { artist: 'Helios', title: 'Halving the Compass' },
      { artist: 'Hammock', title: 'Breathturn' },
    ],
  },
  classical: {
    id: 'classical',
    name: 'Классика для ясной головы',
    style: 'Классическая музыка',
    tags: ['без слов', 'фортепиано', 'спокойно'],
    about:
      'Спокойная фортепианная и оркестровая музыка. Она упорядочивает мысли и подходит для учёбы и сложных задач.',
    tip: 'Начните с Баха: его музыка ровная по темпу и меньше всего отвлекает.',
    tracks: [
      { artist: 'Иоганн Себастьян Бах', title: 'Гольдберг-вариации: Ария' },
      { artist: 'Иоганн Себастьян Бах', title: 'Сюита для виолончели №1: Прелюдия' },
      { artist: 'Клод Дебюсси', title: 'Лунный свет' },
      { artist: 'Эрик Сати', title: 'Гимнопедия №1' },
      { artist: 'Фредерик Шопен', title: 'Ноктюрн op. 9 №2' },
      { artist: 'Вольфганг Амадей Моцарт', title: 'Соната для фортепиано №16' },
      { artist: 'Людвиг ван Бетховен', title: 'Лунная соната' },
      { artist: 'Антонио Вивальди', title: 'Времена года: Весна' },
    ],
  },
  noise: {
    id: 'noise',
    name: 'Шумовая завеса',
    style: 'Белый и коричневый шум',
    tags: ['ровный звук', 'маскирует шум', 'без музыки'],
    about:
      'Ровный шум без мелодии закрывает посторонние звуки: разговоры, гул, хлопки дверей. Мозгу не за что зацепиться, и внимание остаётся на задаче.',
    tip: 'Коричневый шум мягче белого — начните с него, если белый кажется резким.',
    tracks: [
      { artist: 'Коричневый шум', title: 'Brown Noise 10 Hours' },
      { artist: 'Белый шум', title: 'White Noise for Focus' },
      { artist: 'Розовый шум', title: 'Pink Noise' },
      { artist: 'Звуки', title: 'Шум дождя за окном' },
      { artist: 'Звуки', title: 'Шум вентилятора' },
      { artist: 'Звуки', title: 'Гул в салоне самолёта' },
      { artist: 'Звуки', title: 'Шум кофейни' },
      { artist: 'Звуки', title: 'Поезд в пути' },
    ],
  },
  nature: {
    id: 'nature',
    name: 'Звуки природы',
    style: 'Природа',
    tags: ['без музыки', 'успокаивает', 'живой звук'],
    about:
      'Дождь, вода, лес — естественный фон, который снимает напряжение и не отвлекает. Подходит, когда нужна почти тишина, но полная тишина давит.',
    tip: 'Выберите один звук и не меняйте его всю сессию — так он быстрее станет незаметным.',
    tracks: [
      { artist: 'Звуки природы', title: 'Дождь в лесу' },
      { artist: 'Звуки природы', title: 'Лесной ручей' },
      { artist: 'Звуки природы', title: 'Морской прибой' },
      { artist: 'Звуки природы', title: 'Пение птиц на рассвете' },
      { artist: 'Звуки природы', title: 'Гроза вдалеке' },
      { artist: 'Звуки природы', title: 'Треск костра' },
      { artist: 'Звуки природы', title: 'Ветер в кронах деревьев' },
      { artist: 'Звуки природы', title: 'Ночной лес' },
    ],
  },
  electronic: {
    id: 'electronic',
    name: 'Электронная музыка для потока',
    style: 'Спокойная электронная музыка',
    tags: ['почти без слов', 'пульсирующий ритм', 'поток'],
    about:
      'Плавная электроника с повторяющимся ритмом помогает войти в состояние потока. Звук плотный, поэтому хорошо отгораживает от окружения.',
    tip: 'Хорошо работает в наушниках — так ритм лучше задаёт темп работе.',
    tracks: [
      { artist: 'Tycho', title: 'Awake' },
      { artist: 'Bonobo', title: 'Kerala' },
      { artist: 'Boards of Canada', title: 'Roygbiv' },
      { artist: 'Kiasmos', title: 'Blurred' },
      { artist: 'Four Tet', title: 'Two Thousand and Seventeen' },
      { artist: 'Jon Hopkins', title: 'Open Eye Signal' },
      { artist: 'Rival Consoles', title: 'Persona' },
      { artist: 'Moderat', title: 'A New Error' },
    ],
  },
  upbeat: {
    id: 'upbeat',
    name: 'Бодрый заряд',
    style: 'Бодрые популярные песни',
    tags: ['со словами', 'быстрый темп', 'энергия'],
    about:
      'Быстрые знакомые песни поднимают настроение и разгоняют темп. Хороши для рутины, уборки и всего, что нужно сделать прямо сейчас.',
    tip: 'Знакомые песни отвлекают меньше новых — подпевать можно, но про себя.',
    tracks: [
      { artist: 'The Weeknd', title: 'Blinding Lights' },
      { artist: 'Dua Lipa', title: 'Levitating' },
      { artist: 'Daft Punk', title: 'Harder, Better, Faster, Stronger' },
      { artist: 'Imagine Dragons', title: 'Believer' },
      { artist: 'Avicii', title: 'Wake Me Up' },
      { artist: 'Calvin Harris', title: 'Feel So Close' },
      { artist: 'Survivor', title: 'Eye of the Tiger' },
      { artist: 'Queen', title: "Don't Stop Me Now" },
    ],
  },
  cinematic: {
    id: 'cinematic',
    name: 'Саундтреки для вдохновения',
    style: 'Музыка из фильмов',
    tags: ['без слов', 'атмосфера', 'подъём'],
    about:
      'Музыка из фильмов создаёт ощущение большой истории. Она будит воображение и помогает в творчестве.',
    tip: 'Ставьте подборку в начале работы, когда нужно придумать идею, а не доделывать мелочи.',
    tracks: [
      { artist: 'Hans Zimmer', title: 'Time' },
      { artist: 'Hans Zimmer', title: 'Cornfield Chase' },
      { artist: 'Max Richter', title: 'On the Nature of Daylight' },
      { artist: 'Ludovico Einaudi', title: 'Experience' },
      { artist: 'Yann Tiersen', title: "Comptine d'un autre été" },
      { artist: 'Joe Hisaishi', title: "One Summer's Day" },
      { artist: 'Ramin Djawadi', title: 'Light of the Seven' },
      { artist: 'Jóhann Jóhannsson', title: 'Flight from the City' },
    ],
  },
  jazz: {
    id: 'jazz',
    name: 'Спокойный джаз',
    style: 'Спокойный джаз',
    tags: ['без слов', 'живой звук', 'уют'],
    about:
      'Живые инструменты создают атмосферу уютного кафе. Музыка бодрит, но не навязывается.',
    tip: 'Хорошо звучит фоном из колонок, а не в наушниках — как в настоящем кафе.',
    tracks: [
      { artist: 'Miles Davis', title: 'So What' },
      { artist: 'Bill Evans', title: 'Peace Piece' },
      { artist: 'Dave Brubeck', title: 'Take Five' },
      { artist: 'Duke Ellington & John Coltrane', title: 'In a Sentimental Mood' },
      { artist: 'Chet Baker', title: 'Almost Blue' },
      { artist: 'Vince Guaraldi Trio', title: 'Linus and Lucy' },
      { artist: 'Herbie Hancock', title: 'Cantaloupe Island' },
      { artist: 'Thelonious Monk', title: "'Round Midnight" },
    ],
  },
  foreign: {
    id: 'foreign',
    name: 'Песни на незнакомом языке',
    style: 'Японские и французские песни',
    tags: ['слова не мешают', 'средний темп', 'лёгкая бодрость'],
    about:
      'Мелодичные песни на языке, который вы не понимаете: голос звучит как ещё один инструмент и не спорит с вашими мыслями.',
    tip: 'Если начали вслушиваться в слова — переключитесь на инструментальную подборку.',
    tracks: [
      { artist: 'Mariya Takeuchi', title: 'Plastic Love' },
      { artist: 'Miki Matsubara', title: 'Mayonaka no Door' },
      { artist: 'Tatsuro Yamashita', title: 'Ride on Time' },
      { artist: 'Anri', title: 'Last Summer Whisper' },
      { artist: 'Taeko Ohnuki', title: '4:00 A.M.' },
      { artist: 'Françoise Hardy', title: "Le temps de l'amour" },
      { artist: 'Carla Bruni', title: "Quelqu'un m'a dit" },
      { artist: 'Zaz', title: 'Les passants' },
    ],
  },
};

const ICONS = {
  arrowDown:
    '<path d="M12 5v14"></path><path d="m19 12-7 7-7-7"></path>',
  headphones:
    '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"></path>',
  check: '<path d="M20 6 9 17l-5-5"></path>',
  lightbulb:
    '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path>',
  music:
    '<path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle>',
  rotate:
    '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path>',
};

function icon(name, size = 20, strokeWidth = 2) {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" ` +
    `viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" ` +
    `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`
  );
}

const state = {
  view: 'intro',
  step: 0,
  answers: {},
  result: null,
  saved: null,
};

const content = document.getElementById('testContent');
const testSection = document.getElementById('test');

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) state.saved = JSON.parse(raw);
  } catch {
    state.saved = null;
  }
}

function computeResult(answers) {
  const scores = Object.fromEntries(ORDER.map((id) => [id, 0]));
  const reasons = [];

  for (const question of QUESTIONS) {
    const option = question.options.find((o) => o.id === answers[question.id]);
    if (!option) continue;
    reasons.push(option.reason);
    for (const [key, value] of Object.entries(option.weights)) {
      scores[key] += value ?? 0;
    }
  }

  const { task, vocal } = answers;
  const excluded = new Set();
  if (task === 'complex' || task === 'creative' || vocal === 'none' || vocal === 'foreign') {
    excluded.add('upbeat');
  }
  if (task === 'complex' || vocal === 'none') {
    excluded.add('foreign');
  }
  if (answers.sensitivity === 'rich' && task === 'complex') {
    reasons.push('Для сложных задач держите громкость пониже.');
  }

  let primary;
  let secondary;
  if (task === 'texts') {
    primary = 'noise';
    secondary = 'nature';
  } else if (task === 'routine' && vocal === 'ok' && answers.tempo === 'fast') {
    primary = 'upbeat';
    secondary = 'electronic';
  } else {
    const sorted = ORDER.filter((id) => !excluded.has(id)).sort(
      (a, b) => scores[b] - scores[a]
    );
    primary = scores[sorted[0]] > 0 ? sorted[0] : 'lofi';
    secondary = sorted.find((id) => id !== primary && scores[id] > 0) ?? null;
  }

  if (reasons.length === 0) {
    reasons.push('Это самый универсальный вариант для работы.');
  }

  return {
    answers,
    primary,
    secondary,
    reasons,
    savedAt: new Date().toISOString(),
  };
}

function trackLinks(track) {
  const query = encodeURIComponent(`${track.artist} ${track.title}`);
  return {
    yandex: `https://music.yandex.ru/search?text=${query}`,
    youtube: `https://www.youtube.com/results?search_query=${query}`,
    vk: `https://vk.com/audio?q=${query}`,
  };
}

function renderIntro() {
  const hasSaved = Boolean(state.saved);
  return `
    <div class="test-grid">
      <div class="intro-copy">
        <div class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span><span>· 5 вопросов · 2 минуты</span></div>
        <h2 class="intro-title">Какая музыка вам&nbsp;нужна, чтобы работать</h2>
        <p class="intro-lead">Короткий тест поможет собрать плейлист, подходящий именно вам.</p>
        <ul class="feature-list">
          <li><span class="dot" aria-hidden="true"></span>Без регистрации</li>
          <li><span class="dot" aria-hidden="true"></span>Ответы не покидают браузер</li>
          <li><span class="dot" aria-hidden="true"></span>Можно пропускать вопросы</li>
        </ul>
        <div class="intro-actions">
          <button type="button" class="btn" data-action="start">Начать тест</button>
          <button type="button" class="btn" data-action="show-saved"${hasSaved ? '' : ' disabled title="Сначала пройдите тест — результат сохранится здесь"'}>Показать сохранённый результат</button>
        </div>
        ${hasSaved ? '' : '<p class="intro-note">Сохранённого результата пока нет — он появится после прохождения теста.</p>'}
      </div>
      <div class="intro-figure">
        <div class="intro-frame">
          <img src="assets/mixer.jpg" alt="Микшерный пульт крупным планом">
        </div>
      </div>
    </div>
  `;
}

function renderQuiz() {
  const question = QUESTIONS[state.step];
  const total = QUESTIONS.length;
  const current = state.answers[question.id];
  const progress = ((state.step + 1) / total) * 100;
  const isLast = state.step === total - 1;

  const options = question.options
    .map((option) => {
      const selected = current === option.id;
      return `
        <button type="button" role="radio" aria-checked="${selected}" class="option" data-action="select" data-option="${option.id}">
          <span class="radio" aria-hidden="true"><span></span></span>
          ${option.label}
        </button>`;
    })
    .join('');

  return `
    <div>
      <div class="quiz-top">
        <div class="quiz-count"><span class="num">${state.step + 1}</span><span class="total"> / ${total}</span></div>
        <div class="quiz-step">${question.step}</div>
      </div>
      <div class="progress" role="progressbar" aria-valuenow="${state.step + 1}" aria-valuemin="1" aria-valuemax="${total}">
        <div class="progress-fill" style="width:${progress}%"></div>
      </div>
      <div class="quiz-body">
        <h2 class="quiz-title">${question.title}</h2>
        <div class="options" role="radiogroup" aria-label="${question.title}">
          ${options}
        </div>
      </div>
      <div class="quiz-footer">
        <div class="quiz-footer-row">
          <button type="button" class="btn" data-action="back">Назад</button>
          <div class="quiz-nav">
            <button type="button" class="btn btn-skip" data-action="skip">
              <span class="skip-main">Пропустить</span>
              <span class="skip-note">не влияет на результат</span>
            </button>
            <button type="button" class="btn" data-action="next"${current ? '' : ' disabled'}>${isLast ? 'Получить плейлист' : 'Далее'}</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderResult() {
  const result = state.result;
  const playlist = CATALOG[result.primary];
  const alternative = result.secondary ? CATALOG[result.secondary] : null;
  const date = new Date(result.savedAt).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
  });

  const tracks = playlist.tracks
    .map((track, index) => {
      const links = trackLinks(track);
      return `
        <li>
          <span class="track-num">${index + 1}</span>
          <div class="track-info">
            <div class="track-title">${track.title}</div>
            <div class="track-artist">${track.artist}</div>
          </div>
          <div class="track-links">
            <a href="${links.yandex}" target="_blank" rel="noopener noreferrer" title="Найти в Яндекс Музыке">Яндекс</a>
            <a href="${links.youtube}" target="_blank" rel="noopener noreferrer" title="Найти на YouTube">YouTube</a>
            <a class="vk" href="${links.vk}" target="_blank" rel="noopener noreferrer" title="Найти в VK Музыке">VK</a>
          </div>
        </li>`;
    })
    .join('');

  const alternativeBlock = alternative
    ? `
      <div class="secondary-block">
        <div class="secondary-label">Если захочется сменить фон</div>
        <div class="secondary-name">${alternative.name}</div>
        <div class="secondary-links">
          ${alternative.tracks
            .slice(0, 3)
            .map(
              (track) =>
                `<a href="${trackLinks(track).yandex}" target="_blank" rel="noopener noreferrer">${track.artist} — ${track.title}</a>`
            )
            .join('')}
        </div>
      </div>`
    : '';

  return `
    <div class="anim-result">
      <div class="result-head">
        <span class="eyebrow-line" aria-hidden="true"></span>
        <span>Ваш плейлист · сохранён ${date}</span>
      </div>
      <div class="result-grid">
        <div>
          <p class="result-style">${playlist.style}</p>
          <h2 class="result-name">${playlist.name}</h2>
          <ul class="tag-list">${playlist.tags.map((tag) => `<li>${tag}</li>`).join('')}</ul>
          <p class="result-about">${playlist.about}</p>
          <div class="reasons">
            <h3>Почему вам подойдёт</h3>
            <ul>
              ${result.reasons
                .map((reason) => `<li>${icon('check', 20)}<span>${reason}</span></li>`)
                .join('')}
            </ul>
          </div>
          <p class="result-tip">${icon('lightbulb', 20)}<span>${playlist.tip}</span></p>
          <div class="result-actions">
            <button type="button" class="btn" data-action="restart">${icon('rotate', 20)}Пройти заново</button>
          </div>
        </div>
        <div class="playlist-card">
          <div class="playlist-head">
            <div class="playlist-icon">${icon('music', 26)}</div>
            <div>
              <div class="playlist-title">${playlist.name}</div>
              <div class="playlist-count">${playlist.tracks.length} треков</div>
            </div>
          </div>
          <ol class="track-list">${tracks}</ol>
          ${alternativeBlock}
        </div>
      </div>
    </div>
  `;
}

function render() {
  if (state.view === 'intro') {
    content.innerHTML = renderIntro();
  } else if (state.view === 'quiz') {
    content.innerHTML = renderQuiz();
  } else if (state.view === 'result' && state.result) {
    content.innerHTML = renderResult();
  }
}

function scrollToTestIfNeeded() {
  const top = testSection.getBoundingClientRect().top;
  if (top < -40 || top > 200) {
    testSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function startTest() {
  state.answers = {};
  state.step = 0;
  state.view = 'quiz';
  render();
  scrollToTestIfNeeded();
}

function goToStep(step) {
  if (step < 0) {
    state.view = 'intro';
  } else {
    state.step = step;
  }
  render();
  scrollToTestIfNeeded();
}

function finish() {
  const result = computeResult(state.answers);
  state.result = result;
  state.saved = result;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
  } catch {
    /* storage can be unavailable (private mode) */
  }
  state.view = 'result';
  render();
  scrollToTestIfNeeded();
}

function nextStep() {
  if (state.step < QUESTIONS.length - 1) {
    goToStep(state.step + 1);
  } else {
    finish();
  }
}

function selectOption(optionId) {
  const question = QUESTIONS[state.step];
  state.answers[question.id] = optionId;

  const buttons = content.querySelectorAll('.option');
  buttons.forEach((button) => {
    button.setAttribute('aria-checked', String(button.dataset.option === optionId));
  });

  const nextButton = content.querySelector('[data-action="next"]');
  if (nextButton) nextButton.disabled = false;
}

function skipQuestion() {
  const question = QUESTIONS[state.step];
  state.answers[question.id] = null;
  nextStep();
}

content.addEventListener('click', (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) return;

  switch (target.dataset.action) {
    case 'start':
      startTest();
      break;
    case 'show-saved':
      if (state.saved) {
        state.result = state.saved;
        state.view = 'result';
        render();
        scrollToTestIfNeeded();
      }
      break;
    case 'select':
      selectOption(target.dataset.option);
      break;
    case 'back':
      goToStep(state.step - 1);
      break;
    case 'skip':
      skipQuestion();
      break;
    case 'next':
      nextStep();
      break;
    case 'restart':
      startTest();
      break;
  }
});

loadSaved();
render();
