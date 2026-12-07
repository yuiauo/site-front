export type Language = 'ru' | 'en';
export type ProjectCategory = 'all' | 'react' | 'vue';
export type ProjectEntry = {
  projectId: string;
  category: ProjectCategory;
  title: string;
  stack: string;
  repository: string;
  description: Record<Language, string>;
  details: Record<Language, string>;
};

export const PROFILE_LINK = 'https://github.com/yuiauo';
export const LANGUAGE_STORAGE = 'personal-site-language';
export const SITE_COPY = {
  ru: {
    name: 'Юрий Бакуров', navigation: ['Проекты', 'Обо мне', 'Заметки', 'Контакт'],
    eyebrow: 'ЛИЧНЫЙ САЙТ / ПОРТФОЛИО', greeting: 'Привет, я Юрий.',
    intro: 'Python-разработчик. Здесь собираю свои проекты, идеи и заметки о том, как они устроены.',
    explore: 'Смотреть проекты', github: 'Мой GitHub', scroll: 'Ниже — то, над чем работаю',
    projectLabel: 'ИЗБРАННОЕ', projectTitle: 'Из идеи — в код.',
    projectIntro: 'Две отправные точки и новый взгляд на личный сайт.',
    filters: ['Все проекты', 'React / Next.js', 'Vue'], projectAction: 'О проекте',
    source: 'Исходный код', close: 'Закрыть', aboutLabel: 'ОБО МНЕ',
    aboutTitle: 'За каждым интерфейсом — человек.',
    aboutText: 'Я Юрий, Python Developer. Этот сайт — моё пространство для проектов и экспериментов с вебом. Мне интересно, как идея превращается в работающий продукт: от логики внутри до того, что видит человек на экране.',
    aboutSecond: 'Здесь я постепенно собираю свою историю в разработке. Начинаю с собственных проектов — без лишнего шума, с открытым исходным кодом.',
    focus: 'Основное направление', focusValue: 'Python-разработка',
    playground: 'Веб-эксперименты', playgroundValue: 'React · Next.js · Vue',
    principle: 'Подход', principleValue: 'Делать. Разбираться. Улучшать.',
    notesLabel: 'РАБОЧИЕ ЗАМЕТКИ', notesTitle: 'В процессе.',
    notesIntro: 'Небольшой журнал решений, с которых начинается этот сайт.',
    contactLabel: 'НА СВЯЗИ', contactTitle: 'Есть что обсудить?',
    contactText: 'Мои репозитории и актуальный профиль — на GitHub. Заглядывайте.',
    contactAction: 'Открыть профиль', footer: 'Собрано с вниманием к деталям.',
    footerNote: 'Python Developer · Личный сайт', menu: 'Открыть меню', all: 'Показаны все проекты',
    noteDate: 'НОЯБРЬ 2026', dialogLabel: 'Информация о проекте', backTop: 'В начало',
  },
  en: {
    name: 'Yuri Bakurov', navigation: ['Projects', 'About', 'Notes', 'Contact'],
    eyebrow: 'PERSONAL WEBSITE / PORTFOLIO', greeting: 'Hi, I’m Yuri.',
    intro: 'A Python developer. A place for my projects, ideas, and notes on how things work.',
    explore: 'Explore projects', github: 'My GitHub', scroll: 'A little further — what I’m building',
    projectLabel: 'SELECTED WORK', projectTitle: 'From idea to code.',
    projectIntro: 'Two starting points. A fresh take on a personal website.',
    filters: ['All projects', 'React / Next.js', 'Vue'], projectAction: 'About this project',
    source: 'Source code', close: 'Close', aboutLabel: 'ABOUT ME',
    aboutTitle: 'A person behind the interface.',
    aboutText: 'I’m Yuri, a Python developer. This is my space for projects and experiments with the web. I’m interested in how an idea becomes a working product, from the logic underneath to what someone sees on screen.',
    aboutSecond: 'I’m gradually putting together my story in development, starting with personal projects. Less noise, open source.',
    focus: 'Main focus', focusValue: 'Python development',
    playground: 'Web experiments', playgroundValue: 'React · Next.js · Vue',
    principle: 'My approach', principleValue: 'Build. Understand. Improve.',
    notesLabel: 'FIELD NOTES', notesTitle: 'Work in progress.',
    notesIntro: 'A small log of the decisions behind this website.',
    contactLabel: 'LET’S CONNECT', contactTitle: 'Something on your mind?',
    contactText: 'Find my repositories and current profile on GitHub. Come take a look.',
    contactAction: 'Visit my profile', footer: 'Made with attention to detail.',
    footerNote: 'Python Developer · Personal website', menu: 'Open menu', all: 'Showing all projects',
    noteDate: 'NOVEMBER 2026', dialogLabel: 'Project information', backTop: 'Back to top',
  },
} as const;
export const PROJECT_ENTRIES: ProjectEntry[] = [
  {
    projectId: 'site-front', category: 'react', title: 'site-front', stack: 'Next.js / React / TypeScript',
    repository: 'https://github.com/yuiauo/site-front',
    description: { ru: 'Каркас личного портфолио на Next.js. Разделы проектов, заметок и контактов.', en: 'A personal portfolio foundation in Next.js, with space for projects, notes, and contact.' },
    details: { ru: 'Исходный проект на Next.js 15 и React 19. В нём заложена структура: главная, обо мне, проекты, блог и контакты. Страницы разделов пока были пустыми. Новый сайт развивает эту структуру и наполняет её локальным контентом.', en: 'The original Next.js 15 and React 19 project defines a home page, about, projects, blog, and contact. Its section pages were still empty. This new website develops that structure with local content.' },
  },
  {
    projectId: 'my-site-front', category: 'vue', title: 'my-site-front', stack: 'Vue / Vite / CSS',
    repository: 'https://github.com/yuiauo/my-site-front',
    description: { ru: 'Ранний визуальный эксперимент: выразительная типографика, карточки и жёлтый акцент.', en: 'An early visual experiment with expressive typography, cards, and a yellow accent.' },
    details: { ru: 'Прототип на Vue 3 и Vite с компонентом JobDescription, контрастными рамками и собственным курсором. Отсюда взяты характер, монохромная основа и жёлтый акцент. Тестовые записи об опыте работы не перенесены как реальные факты.', en: 'A Vue 3 and Vite prototype with a JobDescription component, bold borders, and a custom cursor. It inspired the visual character, monochrome base, and yellow accent. Placeholder employment records have not been presented as real experience.' },
  },
];
export const NOTE_ENTRIES = [
  {
    noteId: 'two-starts', tag: 'DESIGN',
    title: { ru: 'Два проекта. Одна отправная точка.', en: 'Two projects. One starting point.' },
    body: { ru: 'В одном репозитории была структура будущего сайта, в другом — первые поиски визуального языка. Новый сайт соединяет эти идеи: разделы портфолио, чёрный текст, светлый фон и один яркий акцент.', en: 'One repository had the structure of a future website. The other explored its visual language. This site brings them together: portfolio sections, dark type, a light background, and one bright accent.' },
  },
  {
    noteId: 'local-first', tag: 'DEVELOPMENT',
    title: { ru: 'Сначала — работающий фронтенд.', en: 'Start with a working frontend.' },
    body: { ru: 'Контент хранится рядом с кодом, а сайт собирается в статические файлы. Переключение языка, фильтры проектов и заметки работают в браузере. База данных и серверное API пока не нужны.', en: 'Content lives alongside the code, and the site builds into static files. Language switching, project filters, and notes work in the browser. No database or backend API is needed yet.' },
  },
  {
    noteId: 'two-languages', tag: 'EXPERIENCE',
    title: { ru: 'Два языка, один интерфейс.', en: 'Two languages, one interface.' },
    body: { ru: 'Русская и английская версии используют одни компоненты. Выбранный язык запоминается в браузере. Навигация, карточки, заметки и подписи доступны в обеих версиях.', en: 'Russian and English share the same components. The browser remembers your language choice. Navigation, project cards, notes, and labels are available in both versions.' },
  },
];
