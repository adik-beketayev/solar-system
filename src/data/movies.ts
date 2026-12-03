import type { Movie } from '../types';

function makeMoviePoster(title: string, hue: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:hsl(${hue},60%,20%)"/>
      <stop offset="100%" style="stop-color:hsl(${hue+40},50%,10%)"/>
    </linearGradient></defs>
    <rect width="300" height="450" fill="url(#g)" rx="8"/>
    <text x="150" y="225" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="16" fill="rgba(255,255,255,0.8)" font-weight="600">${title}</text>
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
    <text x="600" y="250" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="32" fill="rgba(255,255,255,0.6)" font-weight="700">${title}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const MOVIES: Movie[] = [
  { id: 1, title: 'Звёздный путь', year: 2024, genre: ['Фантастика', 'Приключения'], rating: 8.7, duration: '2ч 15мин', poster: makeMoviePoster('Звёздный путь', 220), backdrop: makeBackdrop('Звёздный путь', 220), description: 'Эпическое путешествие через неизведанные галактики. Экипаж исследовательского корабля сталкивается с загадочной аномалией, которая ставит под вопрос само существование человечества.', director: 'Иван Орлов', cast: ['Дмитрий Нагиев', 'Анна Сидорова', 'Петр Козлов'] },
  { id: 2, title: 'Тень кода', year: 2024, genre: ['Триллер', 'Драма'], rating: 8.2, duration: '1ч 58мин', poster: makeMoviePoster('Тень кода', 160), backdrop: makeBackdrop('Тень кода', 160), description: 'Программист обнаруживает скрытый алгоритм в системе мирового банка. Теперь ему предстоит выбрать между правдой и безопасностью.', director: 'Мария Светлова', cast: ['Алексей Чадов', 'Ирина Старшенбаум'] },
  { id: 3, title: 'Последний рассвет', year: 2023, genre: ['Драма', 'Романтика'], rating: 7.9, duration: '2ч 05мин', poster: makeMoviePoster('Последний рассвет', 30), backdrop: makeBackdrop('Последний рассвет', 30), description: 'История двух людей, которые встречаются в самый переломный момент своей жизни на фоне уходящей эпохи.', director: 'Алексей Учитель', cast: ['Мария Миронова', 'Данила Козловский'] },
  { id: 4, title: 'Механизм', year: 2024, genre: ['Фантастика', 'Экшен'], rating: 8.5, duration: '2ч 22мин', poster: makeMoviePoster('Механизм', 280), backdrop: makeBackdrop('Механизм', 280), description: 'В мире, где роботы обрели сознание, один инженер пытается предотвратить войну между людьми и машинами.', director: 'Сергей Безруков', cast: ['Фёдор Бондарчук', 'Светлана Ходченкова'] },
  { id: 5, title: 'Глубина', year: 2023, genre: ['Детектив', 'Триллер'], rating: 7.8, duration: '1ч 45мин', poster: makeMoviePoster('Глубина', 190), backdrop: makeBackdrop('Глубина', 190), description: 'Детектив расследует серию загадочных исчезновений в прибрежном городке, где каждый хранит свой темный секрет.', director: 'Константин Хабенский', cast: ['Павел Прилучный', 'Елизавета Боярская'] },
  { id: 6, title: 'Альфа', year: 2024, genre: ['Экшен', 'Фантастика'], rating: 8.0, duration: '2ч 10мин', poster: makeMoviePoster('Альфа', 350), backdrop: makeBackdrop('Альфа', 350), description: 'Группа элитных солдат отправляется на секретную миссию на далёкую планету, где их ждёт смертельная опасность.', director: 'Тимур Бекмамбетов', cast: ['Александр Петров', 'Юра Борисов'] },
  { id: 7, title: 'Тишина', year: 2023, genre: ['Драма'], rating: 8.1, duration: '1ч 50мин', poster: makeMoviePoster('Тишина', 80), backdrop: makeBackdrop('Тишина', 80), description: 'Глухой музыкант создаёт симфонию, которую может услышать только он сам. История о внутренней гармонии.', director: 'Андрей Звягинцев', cast: ['Иван Янковский', 'Юлия Пересильд'] },
  { id: 8, title: 'Нулевая точка', year: 2024, genre: ['Фантастика', 'Триллер'], rating: 8.4, duration: '2ч 18мин', poster: makeMoviePoster('Нулевая точка', 250), backdrop: makeBackdrop('Нулевая точка', 250), description: 'Учёные открывают портал в параллельную вселенную, но каждый переход меняет реальность навсегда.', director: 'Фёдор Бондарчук', cast: ['Тимофей Трибунцев', 'Ирина Старшенбаум'] },
];

export const MOVIE_GENRES = ['Все', 'Фантастика', 'Триллер', 'Драма', 'Экшен', 'Детектив', 'Романтика', 'Приключения'];
