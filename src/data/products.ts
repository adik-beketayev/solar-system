import type { Product } from '../types';

const categories = ['Электроника', 'Одежда', 'Книги', 'Аксессуары', 'Дом и сад', 'Спорт'];

const productImages: Record<string, string> = {};

// Generate gradient-based placeholder images via SVG data URIs
function makeProductImage(name: string, hue: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:hsl(${hue},60%,30%)"/>
      <stop offset="100%" style="stop-color:hsl(${hue + 40},70%,20%)"/>
    </linearGradient></defs>
    <rect width="400" height="400" fill="url(#g)" rx="12"/>
    <text x="200" y="200" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="18" fill="rgba(255,255,255,0.8)" font-weight="600">${name}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Беспроводные наушники Pro', price: 8990, oldPrice: 12990, image: makeProductImage('🎧 Наушники', 260), category: 'Электроника', rating: 4.8, reviews: 234, description: 'Премиальные беспроводные наушники с активным шумоподавлением, 30 часов автономной работы и поддержкой Hi-Res Audio.', inStock: true },
  { id: 2, name: 'Умные часы Galaxy', price: 24990, image: makeProductImage('⌚ Часы', 200), category: 'Электроника', rating: 4.6, reviews: 156, description: 'Смарт-часы с AMOLED-дисплеем, мониторингом здоровья, GPS и водозащитой 5ATM.', inStock: true },
  { id: 3, name: 'Кожаный рюкзак Urban', price: 5490, oldPrice: 7490, image: makeProductImage('🎒 Рюкзак', 30), category: 'Аксессуары', rating: 4.7, reviews: 89, description: 'Стильный городской рюкзак из натуральной кожи с отделением для ноутбука 15.6".', inStock: true },
  { id: 4, name: 'Кроссовки Runner X', price: 11990, image: makeProductImage('👟 Кроссовки', 150), category: 'Спорт', rating: 4.5, reviews: 312, description: 'Легкие беговые кроссовки с амортизацией нового поколения и дышащим верхом.', inStock: true },
  { id: 5, name: 'Механическая клавиатура RGB', price: 6990, oldPrice: 9490, image: makeProductImage('⌨️ Клавиатура', 280), category: 'Электроника', rating: 4.9, reviews: 445, description: 'Механическая клавиатура с переключателями Cherry MX, RGB-подсветкой и алюминиевым корпусом.', inStock: true },
  { id: 6, name: 'Куртка-ветровка Storm', price: 7990, image: makeProductImage('🧥 Куртка', 210), category: 'Одежда', rating: 4.4, reviews: 67, description: 'Водонепроницаемая ветровка с мембраной Gore-Tex и складывающимся капюшоном.', inStock: true },
  { id: 7, name: 'Настольная лампа Ambient', price: 3990, image: makeProductImage('💡 Лампа', 45), category: 'Дом и сад', rating: 4.3, reviews: 128, description: 'Дизайнерская настольная лампа с беспроводной зарядкой, плавной регулировкой яркости и цвета.', inStock: true },
  { id: 8, name: 'Роман «Код да Винчи»', price: 690, image: makeProductImage('📖 Книга', 0), category: 'Книги', rating: 4.2, reviews: 892, description: 'Увлекательный интеллектуальный детектив Дэна Брауна. Твёрдый переплёт, 512 страниц.', inStock: true },
  { id: 9, name: 'Портативная колонка Bass', price: 4490, oldPrice: 5990, image: makeProductImage('🔊 Колонка', 320), category: 'Электроника', rating: 4.6, reviews: 201, description: 'Мощная портативная Bluetooth-колонка с 360° звуком и защитой IP67.', inStock: true },
  { id: 10, name: 'Футболка Premium Cotton', price: 2490, image: makeProductImage('👕 Футболка', 180), category: 'Одежда', rating: 4.5, reviews: 156, description: 'Базовая футболка из 100% органического хлопка премиум-качества.', inStock: true },
  { id: 11, name: 'Yoga Mat Pro', price: 3290, image: makeProductImage('🧘 Коврик', 140), category: 'Спорт', rating: 4.7, reviews: 234, description: 'Профессиональный коврик для йоги из TPE с нескользящим покрытием, толщина 6 мм.', inStock: true },
  { id: 12, name: 'Кашпо Ceramic Studio', price: 1890, image: makeProductImage('🌱 Кашпо', 100), category: 'Дом и сад', rating: 4.1, reviews: 45, description: 'Керамическое кашпо ручной работы с дренажным отверстием и поддоном.', inStock: false },
];

export const PRODUCT_CATEGORIES = categories;
