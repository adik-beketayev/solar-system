import { escapeSvgText } from '../i18n';
import { tr } from '../i18n';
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
    <text x="150" y="250" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" fill="rgba(255,255,255,0.7)" font-weight="500">${escapeSvgText(title)}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const TRACKS: MusicTrack[] = [
  { id: 1, title: tr("Ночной город"), artist: tr("Электро Волна"), album: tr("Неоновые сны"), cover: makeCover(tr("Ночной город"), 260), duration: 234, genre: tr("Электронная") },
  { id: 2, title: tr("Рассвет над морем"), artist: tr("Спокойствие"), album: 'Ambient Escape', cover: makeCover(tr("Рассвет"), 180), duration: 312, genre: tr("Ambient") },
  { id: 3, title: tr("Биты и байты"), artist: 'Code Rhythm', album: 'Digital Flow', cover: makeCover(tr("Биты и байты"), 300), duration: 198, genre: 'Lo-Fi' },
  { id: 4, title: tr("Стеклянный дождь"), artist: tr("Прозрачность"), album: 'Crystal Clear', cover: makeCover(tr("Стеклянный дождь"), 200), duration: 267, genre: tr("Chillout") },
  { id: 5, title: tr("Космический полёт"), artist: 'StarDust', album: 'Beyond Gravity', cover: makeCover(tr("Космический полёт"), 240), duration: 345, genre: tr("Space") },
  { id: 6, title: tr("Утренний кофе"), artist: 'Jazz Cafe', album: 'Morning Brew', cover: makeCover(tr("Утренний кофе"), 30), duration: 215, genre: tr("Jazz") },
  { id: 7, title: tr("Пульс мегаполиса"), artist: 'Urban Beat', album: 'City Lights', cover: makeCover(tr("Пульс мегаполиса"), 350), duration: 189, genre: tr("Электронная") },
  { id: 8, title: tr("Тихая гавань"), artist: tr("Спокойствие"), album: 'Ambient Escape', cover: makeCover(tr("Тихая гавань"), 150), duration: 298, genre: tr("Ambient") },
  { id: 9, title: tr("Ретро волна"), artist: 'Synthwave 84', album: 'Neon Drive', cover: makeCover(tr("Ретро волна"), 320), duration: 224, genre: 'Synthwave' },
  { id: 10, title: tr("Лунная соната 2.0"), artist: 'Neo Classic', album: 'Digital Classics', cover: makeCover(tr("Лунная соната"), 270), duration: 356, genre: tr("Classical") },
  { id: 11, title: tr("Облачный атлас"), artist: 'Drift', album: 'Skyward', cover: makeCover(tr("Облачный атлас"), 190), duration: 280, genre: tr("Chillout") },
  { id: 12, title: tr("Кибер-панк"), artist: 'Neon Haze', album: 'Chrome Dreams', cover: makeCover(tr("Кибер-панк"), 10), duration: 203, genre: tr("Электронная") },
];

export const PLAYLISTS: Playlist[] = [
  { id: 1, name: tr("Для работы"), cover: makeCover(tr("Для работы"), 220), tracks: [3, 4, 6, 8, 11] },
  { id: 2, name: tr("Вечерний чилл"), cover: makeCover(tr("Вечерний чилл"), 280), tracks: [2, 4, 5, 8, 10] },
  { id: 3, name: tr("Энергия"), cover: makeCover(tr("Энергия"), 0), tracks: [1, 7, 9, 12] },
];

export const MUSIC_GENRES = [tr("Все"), tr("Электронная"), tr("Ambient"), 'Lo-Fi', tr("Chillout"), tr("Space"), tr("Jazz"), 'Synthwave', tr("Classical")];
