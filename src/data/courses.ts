import { escapeSvgText } from '../i18n';
import { tr } from '../i18n';
import type { Course } from '../types';

function makeCourseImage(title: string, hue: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="340" viewBox="0 0 600 340">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:hsl(${hue},65%,25%)"/>
      <stop offset="100%" style="stop-color:hsl(${hue+30},55%,15%)"/>
    </linearGradient></defs>
    <rect width="600" height="340" fill="url(#g)" rx="12"/>
    <text x="300" y="170" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="20" fill="rgba(255,255,255,0.85)" font-weight="600">${escapeSvgText(title)}</text>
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
    id: 1, title: tr("React и TypeScript с нуля"), instructor: tr("Алексей Петров"), instructorAvatar: makeAvatar(tr("Алексей Петров"), 220), category: 'Frontend', level: tr("Начальный"), rating: 4.9, students: 12450, price: 4990, image: makeCourseImage('React + TypeScript', 220), description: tr("Полный курс по React 18 и TypeScript. Научитесь создавать современные веб-приложения с хуками, контекстом и продвинутыми паттернами."), duration: tr("42 часа"),
    lessons: [
      { id: 1, title: tr("Введение в React"), duration: tr("45 мин"), type: 'video' },
      { id: 2, title: tr("JSX и компоненты"), duration: tr("1 ч 10 мин"), type: 'video' },
      { id: 3, title: tr("Пропсы и состояние"), duration: tr("55 мин"), type: 'video' },
      { id: 4, title: tr("Тест: Основы React"), duration: tr("15 мин"), type: 'quiz' },
      { id: 5, title: tr("Хуки: useState и useEffect"), duration: tr("1 ч 20 мин"), type: 'video' },
      { id: 6, title: tr("TypeScript основы"), duration: tr("1 ч"), type: 'video' },
      { id: 7, title: tr("Типизация компонентов"), duration: tr("50 мин"), type: 'video' },
      { id: 8, title: 'React Router', duration: tr("45 мин"), type: 'video' },
    ],
  },
  {
    id: 2, title: tr("Python для Data Science"), instructor: tr("Мария Иванова"), instructorAvatar: makeAvatar(tr("Мария Иванова"), 280), category: tr("Data Science"), level: tr("Средний"), rating: 4.8, students: 8920, price: 6990, image: makeCourseImage('Python Data Science', 280), description: tr("Изучите анализ данных, визуализацию и машинное обучение с Python, pandas, matplotlib и scikit-learn."), duration: tr("56 часов"),
    lessons: [
      { id: 1, title: tr("Основы Python для DS"), duration: tr("1 ч"), type: 'video' },
      { id: 2, title: tr("NumPy и массивы"), duration: tr("1 ч 15 мин"), type: 'video' },
      { id: 3, title: 'Pandas: DataFrames', duration: tr("1 ч 30 мин"), type: 'video' },
      { id: 4, title: tr("Визуализация данных"), duration: tr("55 мин"), type: 'video' },
      { id: 5, title: tr("Статистический анализ"), duration: tr("1 ч 10 мин"), type: 'video' },
      { id: 6, title: tr("Тест: Анализ данных"), duration: tr("20 мин"), type: 'quiz' },
    ],
  },
  {
    id: 3, title: tr("UI/UX Дизайн на Figma"), instructor: tr("Дарья Козлова"), instructorAvatar: makeAvatar(tr("Дарья Козлова"), 340), category: tr("Дизайн"), level: tr("Начальный"), rating: 4.7, students: 6730, price: 3990, image: makeCourseImage('UI/UX Figma', 340), description: tr("От основ дизайна до создания полноценных прототипов в Figma. Научитесь создавать красивые и удобные интерфейсы."), duration: tr("38 часов"),
    lessons: [
      { id: 1, title: tr("Принципы UI дизайна"), duration: tr("50 мин"), type: 'video' },
      { id: 2, title: tr("Знакомство с Figma"), duration: tr("40 мин"), type: 'video' },
      { id: 3, title: tr("Компоненты и стили"), duration: tr("1 ч"), type: 'video' },
      { id: 4, title: tr("Прототипирование"), duration: tr("1 ч 15 мин"), type: 'video' },
      { id: 5, title: tr("Практика: Мобильное приложение"), duration: tr("2 ч"), type: 'text' },
    ],
  },
  {
    id: 4, title: tr("Node.js и Express"), instructor: tr("Игорь Смирнов"), instructorAvatar: makeAvatar(tr("Игорь Смирнов"), 120), category: 'Backend', level: tr("Средний"), rating: 4.6, students: 5210, price: 5490, image: makeCourseImage('Node.js Express', 120), description: tr("Разработка REST API, аутентификация, базы данных, и деплой серверных приложений на Node.js."), duration: tr("48 часов"),
    lessons: [
      { id: 1, title: tr("Введение в Node.js"), duration: tr("45 мин"), type: 'video' },
      { id: 2, title: tr("Express.js фреймворк"), duration: tr("1 ч"), type: 'video' },
      { id: 3, title: tr("REST API дизайн"), duration: tr("1 ч 10 мин"), type: 'video' },
      { id: 4, title: tr("MongoDB и Mongoose"), duration: tr("1 ч 20 мин"), type: 'video' },
      { id: 5, title: tr("Аутентификация JWT"), duration: tr("55 мин"), type: 'video' },
    ],
  },
  {
    id: 5, title: tr("DevOps и Docker"), instructor: tr("Николай Волков"), instructorAvatar: makeAvatar(tr("Николай Волков"), 180), category: 'DevOps', level: tr("Продвинутый"), rating: 4.8, students: 3890, price: 7990, image: makeCourseImage('DevOps Docker', 180), description: tr("Контейнеризация, CI/CD, Kubernetes, мониторинг и автоматизация развертывания."), duration: tr("52 часа"),
    lessons: [
      { id: 1, title: tr("Введение в DevOps"), duration: tr("40 мин"), type: 'video' },
      { id: 2, title: tr("Docker основы"), duration: tr("1 ч 15 мин"), type: 'video' },
      { id: 3, title: 'Docker Compose', duration: tr("55 мин"), type: 'video' },
      { id: 4, title: tr("CI/CD пайплайны"), duration: tr("1 ч 30 мин"), type: 'video' },
    ],
  },
  {
    id: 6, title: tr("Мобильная разработка на Flutter"), instructor: tr("Елена Новикова"), instructorAvatar: makeAvatar(tr("Елена Новикова"), 40), category: tr("Mobile"), level: tr("Начальный"), rating: 4.5, students: 4560, price: 5990, image: makeCourseImage('Flutter Mobile', 40), description: tr("Создание кросс-платформенных мобильных приложений на Flutter и Dart с нуля."), duration: tr("44 часа"),
    lessons: [
      { id: 1, title: tr("Dart: основы языка"), duration: tr("1 ч"), type: 'video' },
      { id: 2, title: tr("Flutter: виджеты"), duration: tr("1 ч 20 мин"), type: 'video' },
      { id: 3, title: tr("Навигация и маршруты"), duration: tr("45 мин"), type: 'video' },
      { id: 4, title: tr("Состояние приложения"), duration: tr("1 ч 10 мин"), type: 'video' },
    ],
  },
];

export const COURSE_CATEGORIES = [tr("Все"), 'Frontend', 'Backend', tr("Data Science"), tr("Дизайн"), 'DevOps', tr("Mobile")];
export const COURSE_LEVELS = [tr("Все"), tr("Начальный"), tr("Средний"), tr("Продвинутый")];
