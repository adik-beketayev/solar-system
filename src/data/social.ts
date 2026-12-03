import type { SocialPost, UserProfile } from '../types';

function makeAvatar(name: string, hue: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">
    <circle cx="40" cy="40" r="40" fill="hsl(${hue},50%,40%)"/>
    <text x="40" y="42" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="24" fill="white" font-weight="600">${name.split(' ').map(n=>n[0]).join('')}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function makePostImage(text: string, hue: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:hsl(${hue},55%,25%)"/>
      <stop offset="100%" style="stop-color:hsl(${hue+60},45%,15%)"/>
    </linearGradient></defs>
    <rect width="600" height="400" fill="url(#g)" rx="8"/>
    <text x="300" y="200" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="18" fill="rgba(255,255,255,0.7)" font-weight="500">${text}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const USERS: UserProfile[] = [
  { id: 1, name: 'Алиса Код', username: 'alice_dev', avatar: makeAvatar('Алиса Код', 260), bio: 'Frontend-разработчица. React, TypeScript, дизайн-системы.', followers: 2840, following: 195, posts: 142 },
  { id: 2, name: 'Максим Байт', username: 'max_byte', avatar: makeAvatar('Максим Байт', 120), bio: 'Full-stack разработчик. Node.js, Python, DevOps.', followers: 5210, following: 312, posts: 234 },
  { id: 3, name: 'Дарья Пиксель', username: 'dasha_pixel', avatar: makeAvatar('Дарья Пиксель', 340), bio: 'UI/UX дизайнер. Figma, Adobe, анимация.', followers: 8900, following: 428, posts: 89 },
  { id: 4, name: 'Артём Лог', username: 'artem_log', avatar: makeAvatar('Артём Лог', 40), bio: 'Data Engineer. Spark, Kafka, облака.', followers: 1560, following: 87, posts: 56 },
  { id: 5, name: 'Катерина Нейро', username: 'kate_neuro', avatar: makeAvatar('Катерина Нейро', 280), bio: 'ML инженер. PyTorch, computer vision, NLP.', followers: 12400, following: 156, posts: 178 },
];

export const MY_PROFILE: UserProfile = {
  id: 100, name: 'Демо Юзер', username: 'demo_user', avatar: makeAvatar('Демо Юзер', 200),
  bio: 'Добро пожаловать в демо-режим социальной сети!', followers: 42, following: 5, posts: 0,
};

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: 1, author: USERS[0],
    content: 'Только что закончила рефакторинг всего проекта на TypeScript strict mode 🎉 Это заняло 3 недели, но теперь кодовая база стала намного чище и безопаснее.',
    image: makePostImage('TypeScript Refactoring', 260),
    likes: 234, comments: [
      { id: 1, author: USERS[1], content: 'Отличная работа! Strict mode — это must have.', createdAt: '2024-09-24T11:30:00Z' },
      { id: 2, author: USERS[2], content: 'Сколько багов нашли в процессе? 😄', createdAt: '2024-09-24T12:00:00Z' },
    ],
    bookmarked: false, liked: false, createdAt: '2024-09-24T10:00:00Z',
  },
  {
    id: 2, author: USERS[2],
    content: 'Новый UI-кит готов! 120 компонентов, 8 тем, полная документация. Скоро open source. Спасибо команде за невероятную работу над этим проектом.',
    image: makePostImage('UI Kit Launch', 340),
    likes: 567, comments: [
      { id: 3, author: USERS[0], content: 'Когда релиз? Очень жду!', createdAt: '2024-09-23T15:00:00Z' },
    ],
    bookmarked: false, liked: false, createdAt: '2024-09-23T14:00:00Z',
  },
  {
    id: 3, author: USERS[1],
    content: 'Провёл нагрузочное тестирование нашего API. 10K RPS на одном инстансе Node.js — это реально. Секрет: правильный пулинг соединений и кэширование в Redis.',
    likes: 189, comments: [
      { id: 4, author: USERS[3], content: 'А какой фреймворк используешь? Express или Fastify?', createdAt: '2024-09-23T10:00:00Z' },
      { id: 5, author: USERS[1], content: 'Fastify + Prisma. Комбинация огонь!', createdAt: '2024-09-23T10:30:00Z' },
    ],
    bookmarked: false, liked: false, createdAt: '2024-09-23T09:00:00Z',
  },
  {
    id: 4, author: USERS[4],
    content: 'Наша модель для детекции объектов на мобильных устройствах достигла 92% accuracy при 30 FPS на iPhone 14. Edge AI — это будущее! 🤖',
    image: makePostImage('Edge AI Model', 280),
    likes: 892, comments: [
      { id: 6, author: USERS[0], content: 'Какой фреймворк для конвертации использовали?', createdAt: '2024-09-22T17:00:00Z' },
    ],
    bookmarked: false, liked: false, createdAt: '2024-09-22T16:00:00Z',
  },
  {
    id: 5, author: USERS[3],
    content: 'Построил real-time дашборд для мониторинга 50 микросервисов. Grafana + Prometheus + custom alerting. Теперь мы видим всё что происходит в продакшене.',
    likes: 145, comments: [],
    bookmarked: false, liked: false, createdAt: '2024-09-22T12:00:00Z',
  },
];
