import { escapeSvgText } from '../i18n';
import { tr } from '../i18n';
import type { Movie } from '../types';

function makeMoviePoster(title: string, hue: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:hsl(${hue},60%,20%)"/>
      <stop offset="100%" style="stop-color:hsl(${hue+40},50%,10%)"/>
    </linearGradient></defs>
    <rect width="300" height="450" fill="url(#g)" rx="8"/>
    <text x="150" y="225" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="16" fill="rgba(255,255,255,0.8)" font-weight="600">${escapeSvgText(title)}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function makeBackdrop(title: string, hue: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="500" viewBox="0 0 1200 500">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:hsl(${hue},50%,15%)"/>
      <stop offset="100%" style="stop-color:hsl(${hue+50},40%,8%)"/>
    </linearGradient></defs>
    <rect width="1200" height="500" fill="url(#g)"/>
    <text x="600" y="250" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="32" fill="rgba(255,255,255,0.6)" font-weight="700">${escapeSvgText(title)}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const MOVIES: Movie[] = [
  { id: 1, title: tr("Звёздный путь"), year: 2024, genre: [tr("Фантастика"), tr("Приключения")], rating: 8.7, duration: tr("2ч 15мин"), poster: makeMoviePoster(tr("Звёздный путь"), 220), backdrop: makeBackdrop(tr("Звёздный путь"), 220), description: tr("Эпическое путешествие через неизведанные галактики. Экипаж исследовательского корабля сталкивается с загадочной аномалией, которая ставит под вопрос само существование человечества."), director: tr("Иван Орлов"), cast: [tr("Дмитрий Нагиев"), tr("Анна Сидорова"), tr("Петр Козлов")] },
  { id: 2, title: tr("Тень кода"), year: 2024, genre: [tr("Триллер"), tr("Драма")], rating: 8.2, duration: tr("1ч 58мин"), poster: makeMoviePoster(tr("Тень кода"), 160), backdrop: makeBackdrop(tr("Тень кода"), 160), description: tr("Программист обнаруживает скрытый алгоритм в системе мирового банка. Теперь ему предстоит выбрать между правдой и безопасностью."), director: tr("Мария Светлова"), cast: [tr("Алексей Чадов"), tr("Ирина Старшенбаум")] },
  { id: 3, title: tr("Последний рассвет"), year: 2023, genre: [tr("Драма"), tr("Романтика")], rating: 7.9, duration: tr("2ч 05мин"), poster: makeMoviePoster(tr("Последний рассвет"), 30), backdrop: makeBackdrop(tr("Последний рассвет"), 30), description: tr("История двух людей, которые встречаются в самый переломный момент своей жизни на фоне уходящей эпохи."), director: tr("Алексей Учитель"), cast: [tr("Мария Миронова"), tr("Данила Козловский")] },
  { id: 4, title: tr("Механизм"), year: 2024, genre: [tr("Фантастика"), tr("Экшен")], rating: 8.5, duration: tr("2ч 22мин"), poster: makeMoviePoster(tr("Механизм"), 280), backdrop: makeBackdrop(tr("Механизм"), 280), description: tr("В мире, где роботы обрели сознание, один инженер пытается предотвратить войну между людьми и машинами."), director: tr("Сергей Безруков"), cast: [tr("Фёдор Бондарчук"), tr("Светлана Ходченкова")] },
  { id: 5, title: tr("Глубина"), year: 2023, genre: [tr("Детектив"), tr("Триллер")], rating: 7.8, duration: tr("1ч 45мин"), poster: makeMoviePoster(tr("Глубина"), 190), backdrop: makeBackdrop(tr("Глубина"), 190), description: tr("Детектив расследует серию загадочных исчезновений в прибрежном городке, где каждый хранит свой темный секрет."), director: tr("Константин Хабенский"), cast: [tr("Павел Прилучный"), tr("Елизавета Боярская")] },
  { id: 6, title: tr("Альфа"), year: 2024, genre: [tr("Экшен"), tr("Фантастика")], rating: 8.0, duration: tr("2ч 10мин"), poster: makeMoviePoster(tr("Альфа"), 350), backdrop: makeBackdrop(tr("Альфа"), 350), description: tr("Группа элитных солдат отправляется на секретную миссию на далёкую планету, где их ждёт смертельная опасность."), director: tr("Тимур Бекмамбетов"), cast: [tr("Александр Петров"), tr("Юра Борисов")] },
  { id: 7, title: tr("Тишина"), year: 2023, genre: [tr("Драма")], rating: 8.1, duration: tr("1ч 50мин"), poster: makeMoviePoster(tr("Тишина"), 80), backdrop: makeBackdrop(tr("Тишина"), 80), description: tr("Глухой музыкант создаёт симфонию, которую может услышать только он сам. История о внутренней гармонии."), director: tr("Андрей Звягинцев"), cast: [tr("Иван Янковский"), tr("Юлия Пересильд")] },
  { id: 8, title: tr("Нулевая точка"), year: 2024, genre: [tr("Фантастика"), tr("Триллер")], rating: 8.4, duration: tr("2ч 18мин"), poster: makeMoviePoster(tr("Нулевая точка"), 250), backdrop: makeBackdrop(tr("Нулевая точка"), 250), description: tr("Учёные открывают портал в параллельную вселенную, но каждый переход меняет реальность навсегда."), director: tr("Фёдор Бондарчук"), cast: [tr("Тимофей Трибунцев"), tr("Ирина Старшенбаум")] },
];

export const MOVIE_GENRES = [tr("Все"), tr("Фантастика"), tr("Триллер"), tr("Драма"), tr("Экшен"), tr("Детектив"), tr("Романтика"), tr("Приключения")];
