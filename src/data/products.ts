import { escapeSvgText } from '../i18n';
import { tr } from '../i18n';
import type { Product } from '../types';

const categories = [tr("Электроника"), tr("Одежда"), tr("Книги"), tr("Аксессуары"), tr("Дом и сад"), tr("Спорт")];

// Generate gradient-based placeholder images via SVG data URIs
function makeProductImage(name: string, hue: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:hsl(${hue},60%,30%)"/>
      <stop offset="100%" style="stop-color:hsl(${hue + 40},70%,20%)"/>
    </linearGradient></defs>
    <rect width="400" height="400" fill="url(#g)" rx="12"/>
    <text x="200" y="200" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="18" fill="rgba(255,255,255,0.8)" font-weight="600">${escapeSvgText(name)}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const PRODUCTS: Product[] = [
  { id: 1, name: tr("Беспроводные наушники Pro"), price: 8990, oldPrice: 12990, image: makeProductImage(tr("🎧 Наушники"), 260), category: tr("Электроника"), rating: 4.8, reviews: 234, description: tr("Премиальные беспроводные наушники с активным шумоподавлением, 30 часов автономной работы и поддержкой Hi-Res Audio."), inStock: true },
  { id: 2, name: tr("Умные часы Galaxy"), price: 24990, image: makeProductImage(tr("⌚ Часы"), 200), category: tr("Электроника"), rating: 4.6, reviews: 156, description: tr("Смарт-часы с AMOLED-дисплеем, мониторингом здоровья, GPS и водозащитой 5ATM."), inStock: true },
  { id: 3, name: tr("Кожаный рюкзак Urban"), price: 5490, oldPrice: 7490, image: makeProductImage(tr("🎒 Рюкзак"), 30), category: tr("Аксессуары"), rating: 4.7, reviews: 89, description: tr("Стильный городской рюкзак из натуральной кожи с отделением для ноутбука 15.6\"."), inStock: true },
  { id: 4, name: tr("Кроссовки Runner X"), price: 11990, image: makeProductImage(tr("👟 Кроссовки"), 150), category: tr("Спорт"), rating: 4.5, reviews: 312, description: tr("Легкие беговые кроссовки с амортизацией нового поколения и дышащим верхом."), inStock: true },
  { id: 5, name: tr("Механическая клавиатура RGB"), price: 6990, oldPrice: 9490, image: makeProductImage(tr("⌨️ Клавиатура"), 280), category: tr("Электроника"), rating: 4.9, reviews: 445, description: tr("Механическая клавиатура с переключателями Cherry MX, RGB-подсветкой и алюминиевым корпусом."), inStock: true },
  { id: 6, name: tr("Куртка-ветровка Storm"), price: 7990, image: makeProductImage(tr("🧥 Куртка"), 210), category: tr("Одежда"), rating: 4.4, reviews: 67, description: tr("Водонепроницаемая ветровка с мембраной Gore-Tex и складывающимся капюшоном."), inStock: true },
  { id: 7, name: tr("Настольная лампа Ambient"), price: 3990, image: makeProductImage(tr("💡 Лампа"), 45), category: tr("Дом и сад"), rating: 4.3, reviews: 128, description: tr("Дизайнерская настольная лампа с беспроводной зарядкой, плавной регулировкой яркости и цвета."), inStock: true },
  { id: 8, name: tr("Роман «Код да Винчи»"), price: 690, image: makeProductImage(tr("📖 Книга"), 0), category: tr("Книги"), rating: 4.2, reviews: 892, description: tr("Увлекательный интеллектуальный детектив Дэна Брауна. Твёрдый переплёт, 512 страниц."), inStock: true },
  { id: 9, name: tr("Портативная колонка Bass"), price: 4490, oldPrice: 5990, image: makeProductImage(tr("🔊 Колонка"), 320), category: tr("Электроника"), rating: 4.6, reviews: 201, description: tr("Мощная портативная Bluetooth-колонка с 360° звуком и защитой IP67."), inStock: true },
  { id: 10, name: tr("Футболка Premium Cotton"), price: 2490, image: makeProductImage(tr("👕 Футболка"), 180), category: tr("Одежда"), rating: 4.5, reviews: 156, description: tr("Базовая футболка из 100% органического хлопка премиум-качества."), inStock: true },
  { id: 11, name: 'Yoga Mat Pro', price: 3290, image: makeProductImage(tr("🧘 Коврик"), 140), category: tr("Спорт"), rating: 4.7, reviews: 234, description: tr("Профессиональный коврик для йоги из TPE с нескользящим покрытием, толщина 6 мм."), inStock: true },
  { id: 12, name: tr("Кашпо Ceramic Studio"), price: 1890, image: makeProductImage(tr("🌱 Кашпо"), 100), category: tr("Дом и сад"), rating: 4.1, reviews: 45, description: tr("Керамическое кашпо ручной работы с дренажным отверстием и поддоном."), inStock: false },
];

export const PRODUCT_CATEGORIES = categories;
