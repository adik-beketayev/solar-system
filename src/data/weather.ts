import { tr } from '../i18n';
import type { WeatherData } from '../types';

export const WEATHER_CITIES: Record<string, WeatherData> = {
  [tr("Москва")]: {
    city: tr("Москва"), country: tr("Россия"), temp: 18, feelsLike: 16, humidity: 65, wind: 4.2, pressure: 1015, description: tr("Переменная облачность"), icon: 'partly-cloudy', sunrise: '06:32', sunset: '18:45',
    hourly: [
      { time: '12:00', temp: 18, icon: 'partly-cloudy' }, { time: '13:00', temp: 19, icon: 'sunny' },
      { time: '14:00', temp: 20, icon: 'sunny' }, { time: '15:00', temp: 20, icon: 'partly-cloudy' },
      { time: '16:00', temp: 19, icon: 'cloudy' }, { time: '17:00', temp: 17, icon: 'cloudy' },
      { time: '18:00', temp: 16, icon: 'partly-cloudy' }, { time: '19:00', temp: 14, icon: 'clear-night' },
    ],
    weekly: [
      { day: tr("Пн"), tempMax: 20, tempMin: 12, icon: 'sunny', description: tr("Ясно") },
      { day: tr("Вт"), tempMax: 22, tempMin: 14, icon: 'sunny', description: tr("Ясно") },
      { day: tr("Ср"), tempMax: 19, tempMin: 13, icon: 'partly-cloudy', description: tr("Облачно") },
      { day: tr("Чт"), tempMax: 16, tempMin: 10, icon: 'rainy', description: tr("Дождь") },
      { day: tr("Пт"), tempMax: 15, tempMin: 9, icon: 'rainy', description: tr("Дождь") },
      { day: tr("Сб"), tempMax: 17, tempMin: 11, icon: 'partly-cloudy', description: tr("Облачно") },
      { day: tr("Вс"), tempMax: 21, tempMin: 13, icon: 'sunny', description: tr("Ясно") },
    ],
  },
  [tr("Санкт-Петербург")]: {
    city: tr("Санкт-Петербург"), country: tr("Россия"), temp: 14, feelsLike: 12, humidity: 78, wind: 6.1, pressure: 1008, description: tr("Облачно с прояснениями"), icon: 'cloudy', sunrise: '06:48', sunset: '18:52',
    hourly: [
      { time: '12:00', temp: 14, icon: 'cloudy' }, { time: '13:00', temp: 15, icon: 'partly-cloudy' },
      { time: '14:00', temp: 15, icon: 'cloudy' }, { time: '15:00', temp: 14, icon: 'rainy' },
      { time: '16:00', temp: 13, icon: 'rainy' }, { time: '17:00', temp: 12, icon: 'cloudy' },
      { time: '18:00', temp: 11, icon: 'cloudy' }, { time: '19:00', temp: 10, icon: 'clear-night' },
    ],
    weekly: [
      { day: tr("Пн"), tempMax: 15, tempMin: 8, icon: 'cloudy', description: tr("Облачно") },
      { day: tr("Вт"), tempMax: 14, tempMin: 7, icon: 'rainy', description: tr("Дождь") },
      { day: tr("Ср"), tempMax: 13, tempMin: 6, icon: 'rainy', description: tr("Дождь") },
      { day: tr("Чт"), tempMax: 16, tempMin: 9, icon: 'partly-cloudy', description: tr("Облачно") },
      { day: tr("Пт"), tempMax: 18, tempMin: 10, icon: 'sunny', description: tr("Ясно") },
      { day: tr("Сб"), tempMax: 17, tempMin: 10, icon: 'partly-cloudy', description: tr("Облачно") },
      { day: tr("Вс"), tempMax: 15, tempMin: 8, icon: 'cloudy', description: tr("Облачно") },
    ],
  },
  [tr("Сочи")]: {
    city: tr("Сочи"), country: tr("Россия"), temp: 27, feelsLike: 29, humidity: 55, wind: 2.8, pressure: 1018, description: tr("Ясно и солнечно"), icon: 'sunny', sunrise: '06:15', sunset: '18:30',
    hourly: [
      { time: '12:00', temp: 27, icon: 'sunny' }, { time: '13:00', temp: 28, icon: 'sunny' },
      { time: '14:00', temp: 29, icon: 'sunny' }, { time: '15:00', temp: 29, icon: 'sunny' },
      { time: '16:00', temp: 28, icon: 'sunny' }, { time: '17:00', temp: 26, icon: 'partly-cloudy' },
      { time: '18:00', temp: 24, icon: 'partly-cloudy' }, { time: '19:00', temp: 22, icon: 'clear-night' },
    ],
    weekly: [
      { day: tr("Пн"), tempMax: 29, tempMin: 21, icon: 'sunny', description: tr("Ясно") },
      { day: tr("Вт"), tempMax: 30, tempMin: 22, icon: 'sunny', description: tr("Ясно") },
      { day: tr("Ср"), tempMax: 28, tempMin: 21, icon: 'partly-cloudy', description: tr("Облачно") },
      { day: tr("Чт"), tempMax: 26, tempMin: 20, icon: 'thunderstorm', description: tr("Гроза") },
      { day: tr("Пт"), tempMax: 27, tempMin: 20, icon: 'sunny', description: tr("Ясно") },
      { day: tr("Сб"), tempMax: 29, tempMin: 21, icon: 'sunny', description: tr("Ясно") },
      { day: tr("Вс"), tempMax: 30, tempMin: 22, icon: 'sunny', description: tr("Ясно") },
    ],
  },
  [tr("Новосибирск")]: {
    city: tr("Новосибирск"), country: tr("Россия"), temp: 8, feelsLike: 5, humidity: 72, wind: 5.5, pressure: 1012, description: tr("Пасмурно"), icon: 'cloudy', sunrise: '06:55', sunset: '18:10',
    hourly: [
      { time: '12:00', temp: 8, icon: 'cloudy' }, { time: '13:00', temp: 9, icon: 'cloudy' },
      { time: '14:00', temp: 9, icon: 'partly-cloudy' }, { time: '15:00', temp: 8, icon: 'cloudy' },
      { time: '16:00', temp: 7, icon: 'rainy' }, { time: '17:00', temp: 6, icon: 'rainy' },
      { time: '18:00', temp: 5, icon: 'cloudy' }, { time: '19:00', temp: 4, icon: 'clear-night' },
    ],
    weekly: [
      { day: tr("Пн"), tempMax: 10, tempMin: 2, icon: 'cloudy', description: tr("Облачно") },
      { day: tr("Вт"), tempMax: 8, tempMin: 0, icon: 'snowy', description: tr("Снег") },
      { day: tr("Ср"), tempMax: 6, tempMin: -2, icon: 'snowy', description: tr("Снег") },
      { day: tr("Чт"), tempMax: 9, tempMin: 1, icon: 'partly-cloudy', description: tr("Облачно") },
      { day: tr("Пт"), tempMax: 12, tempMin: 3, icon: 'sunny', description: tr("Ясно") },
      { day: tr("Сб"), tempMax: 11, tempMin: 3, icon: 'partly-cloudy', description: tr("Облачно") },
      { day: tr("Вс"), tempMax: 10, tempMin: 2, icon: 'cloudy', description: tr("Облачно") },
    ],
  },
};

export const AVAILABLE_CITIES = Object.keys(WEATHER_CITIES);
