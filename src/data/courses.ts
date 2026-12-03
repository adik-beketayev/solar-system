import type { Course } from '../types';

function makeCourseImage(title: string, hue: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="340" viewBox="0 0 600 340">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:hsl(${hue},65%,25%)"/>
      <stop offset="100%" style="stop-color:hsl(${hue+30},55%,15%)"/>
    </linearGradient></defs>
    <rect width="600" height="340" fill="url(#g)" rx="12"/>
    <text x="300" y="170" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="20" fill="rgba(255,255,255,0.85)" font-weight="600">${title}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function makeAvatar(name: string, hue: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">
    <circle cx="40" cy="40" r="40" fill="hsl(${hue},50%,40%)"/>
    <text x="40" y="42" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="24" fill="white" font-weight="600">${name.split(' ').map(n=>n[0]).join('')}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const COURSES: Course[] = [
  {
    id: 1, title: 'React и TypeScript с нуля', instructor: 'Алексей Петров', instructorAvatar: makeAvatar('Алексей Петров', 220), category: 'Frontend', level: 'Начальный', rating: 4.9, students: 12450, price: 4990, image: makeCourseImage('React + TypeScript', 220), description: 'Полный курс по React 18 и TypeScript. Научитесь создавать современные веб-приложения с хуками, контекстом и продвинутыми паттернами.', duration: '42 часа',
    lessons: [
      { id: 1, title: 'Введение в React', duration: '45 мин', type: 'video' },
      { id: 2, title: 'JSX и компоненты', duration: '1 ч 10 мин', type: 'video' },
      { id: 3, title: 'Пропсы и состояние', duration: '55 мин', type: 'video' },
      { id: 4, title: 'Тест: Основы React', duration: '15 мин', type: 'quiz' },
      { id: 5, title: 'Хуки: useState и useEffect', duration: '1 ч 20 мин', type: 'video' },
      { id: 6, title: 'TypeScript основы', duration: '1 ч', type: 'video' },
      { id: 7, title: 'Типизация компонентов', duration: '50 мин', type: 'video' },
      { id: 8, title: 'React Router', duration: '45 мин', type: 'video' },
    ],
  },
  {
    id: 2, title: 'Python для Data Science', instructor: 'Мария Иванова', instructorAvatar: makeAvatar('Мария Иванова', 280), category: 'Data Science', level: 'Средний', rating: 4.8, students: 8920, price: 6990, image: makeCourseImage('Python Data Science', 280), description: 'Изучите анализ данных, визуализацию и машинное обучение с Python, pandas, matplotlib и scikit-learn.', duration: '56 часов',
    lessons: [
      { id: 1, title: 'Основы Python для DS', duration: '1 ч', type: 'video' },
      { id: 2, title: 'NumPy и массивы', duration: '1 ч 15 мин', type: 'video' },
      { id: 3, title: 'Pandas: DataFrames', duration: '1 ч 30 мин', type: 'video' },
      { id: 4, title: 'Визуализация данных', duration: '55 мин', type: 'video' },
      { id: 5, title: 'Статистический анализ', duration: '1 ч 10 мин', type: 'video' },
      { id: 6, title: 'Тест: Анализ данных', duration: '20 мин', type: 'quiz' },
    ],
  },
  {
    id: 3, title: 'UI/UX Дизайн на Figma', instructor: 'Дарья Козлова', instructorAvatar: makeAvatar('Дарья Козлова', 340), category: 'Дизайн', level: 'Начальный', rating: 4.7, students: 6730, price: 3990, image: makeCourseImage('UI/UX Figma', 340), description: 'От основ дизайна до создания полноценных прототипов в Figma. Научитесь создавать красивые и удобные интерфейсы.', duration: '38 часов',
    lessons: [
      { id: 1, title: 'Принципы UI дизайна', duration: '50 мин', type: 'video' },
      { id: 2, title: 'Знакомство с Figma', duration: '40 мин', type: 'video' },
      { id: 3, title: 'Компоненты и стили', duration: '1 ч', type: 'video' },
      { id: 4, title: 'Прототипирование', duration: '1 ч 15 мин', type: 'video' },
      { id: 5, title: 'Практика: Мобильное приложение', duration: '2 ч', type: 'text' },
    ],
  },
  {
    id: 4, title: 'Node.js и Express', instructor: 'Игорь Смирнов', instructorAvatar: makeAvatar('Игорь Смирнов', 120), category: 'Backend', level: 'Средний', rating: 4.6, students: 5210, price: 5490, image: makeCourseImage('Node.js Express', 120), description: 'Разработка REST API, аутентификация, базы данных, и деплой серверных приложений на Node.js.', duration: '48 часов',
    lessons: [
      { id: 1, title: 'Введение в Node.js', duration: '45 мин', type: 'video' },
      { id: 2, title: 'Express.js фреймворк', duration: '1 ч', type: 'video' },
      { id: 3, title: 'REST API дизайн', duration: '1 ч 10 мин', type: 'video' },
      { id: 4, title: 'MongoDB и Mongoose', duration: '1 ч 20 мин', type: 'video' },
      { id: 5, title: 'Аутентификация JWT', duration: '55 мин', type: 'video' },
    ],
  },
  {
    id: 5, title: 'DevOps и Docker', instructor: 'Николай Волков', instructorAvatar: makeAvatar('Николай Волков', 180), category: 'DevOps', level: 'Продвинутый', rating: 4.8, students: 3890, price: 7990, image: makeCourseImage('DevOps Docker', 180), description: 'Контейнеризация, CI/CD, Kubernetes, мониторинг и автоматизация развертывания.', duration: '52 часа',
    lessons: [
      { id: 1, title: 'Введение в DevOps', duration: '40 мин', type: 'video' },
      { id: 2, title: 'Docker основы', duration: '1 ч 15 мин', type: 'video' },
      { id: 3, title: 'Docker Compose', duration: '55 мин', type: 'video' },
      { id: 4, title: 'CI/CD пайплайны', duration: '1 ч 30 мин', type: 'video' },
    ],
  },
  {
    id: 6, title: 'Мобильная разработка на Flutter', instructor: 'Елена Новикова', instructorAvatar: makeAvatar('Елена Новикова', 40), category: 'Mobile', level: 'Начальный', rating: 4.5, students: 4560, price: 5990, image: makeCourseImage('Flutter Mobile', 40), description: 'Создание кросс-платформенных мобильных приложений на Flutter и Dart с нуля.', duration: '44 часа',
    lessons: [
      { id: 1, title: 'Dart: основы языка', duration: '1 ч', type: 'video' },
      { id: 2, title: 'Flutter: виджеты', duration: '1 ч 20 мин', type: 'video' },
      { id: 3, title: 'Навигация и маршруты', duration: '45 мин', type: 'video' },
      { id: 4, title: 'Состояние приложения', duration: '1 ч 10 мин', type: 'video' },
    ],
  },
];

export const COURSE_CATEGORIES = ['Все', 'Frontend', 'Backend', 'Data Science', 'Дизайн', 'DevOps', 'Mobile'];
export const COURSE_LEVELS = ['Все', 'Начальный', 'Средний', 'Продвинутый'];
