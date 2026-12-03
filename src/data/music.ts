import type { MusicTrack, Playlist } from '../types';

function makeCover(title: string, hue: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
    <defs><radialGradient id="g" cx="30%" cy="30%">
      <stop offset="0%" style="stop-color:hsl(${hue},65%,35%)"/>
      <stop offset="100%" style="stop-color:hsl(${hue+40},50%,12%)"/>
    </radialGradient></defs>
    <rect width="300" height="300" fill="url(#g)" rx="12"/>
    <circle cx="150" cy="150" r="60" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="2"/>
    <circle cx="150" cy="150" r="20" fill="rgba(255,255,255,0.15)"/>
    <text x="150" y="250" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" fill="rgba(255,255,255,0.7)" font-weight="500">${title}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const TRACKS: MusicTrack[] = [
  { id: 1, title: 'Ночной город', artist: 'Электро Волна', album: 'Неоновые сны', cover: makeCover('Ночной город', 260), duration: 234, genre: 'Электронная' },
  { id: 2, title: 'Рассвет над морем', artist: 'Спокойствие', album: 'Ambient Escape', cover: makeCover('Рассвет', 180), duration: 312, genre: 'Ambient' },
  { id: 3, title: 'Биты и байты', artist: 'Code Rhythm', album: 'Digital Flow', cover: makeCover('Биты и байты', 300), duration: 198, genre: 'Lo-Fi' },
  { id: 4, title: 'Стеклянный дождь', artist: 'Прозрачность', album: 'Crystal Clear', cover: makeCover('Стеклянный дождь', 200), duration: 267, genre: 'Chillout' },
  { id: 5, title: 'Космический полёт', artist: 'StarDust', album: 'Beyond Gravity', cover: makeCover('Космический полёт', 240), duration: 345, genre: 'Space' },
  { id: 6, title: 'Утренний кофе', artist: 'Jazz Cafe', album: 'Morning Brew', cover: makeCover('Утренний кофе', 30), duration: 215, genre: 'Jazz' },
  { id: 7, title: 'Пульс мегаполиса', artist: 'Urban Beat', album: 'City Lights', cover: makeCover('Пульс мегаполиса', 350), duration: 189, genre: 'Электронная' },
  { id: 8, title: 'Тихая гавань', artist: 'Спокойствие', album: 'Ambient Escape', cover: makeCover('Тихая гавань', 150), duration: 298, genre: 'Ambient' },
  { id: 9, title: 'Ретро волна', artist: 'Synthwave 84', album: 'Neon Drive', cover: makeCover('Ретро волна', 320), duration: 224, genre: 'Synthwave' },
  { id: 10, title: 'Лунная соната 2.0', artist: 'Neo Classic', album: 'Digital Classics', cover: makeCover('Лунная соната', 270), duration: 356, genre: 'Classical' },
  { id: 11, title: 'Облачный атлас', artist: 'Drift', album: 'Skyward', cover: makeCover('Облачный атлас', 190), duration: 280, genre: 'Chillout' },
  { id: 12, title: 'Кибер-панк', artist: 'Neon Haze', album: 'Chrome Dreams', cover: makeCover('Кибер-панк', 10), duration: 203, genre: 'Электронная' },
];

export const PLAYLISTS: Playlist[] = [
  { id: 1, name: 'Для работы', cover: makeCover('Для работы', 220), tracks: [3, 4, 6, 8, 11] },
  { id: 2, name: 'Вечерний чилл', cover: makeCover('Вечерний чилл', 280), tracks: [2, 4, 5, 8, 10] },
  { id: 3, name: 'Энергия', cover: makeCover('Энергия', 0), tracks: [1, 7, 9, 12] },
];

export const MUSIC_GENRES = ['Все', 'Электронная', 'Ambient', 'Lo-Fi', 'Chillout', 'Space', 'Jazz', 'Synthwave', 'Classical'];
