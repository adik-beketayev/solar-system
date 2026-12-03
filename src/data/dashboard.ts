import type { DashboardKPI } from '../types';

export const DASHBOARD_KPIS: DashboardKPI[] = [
  { title: 'Выручка', value: '₽ 2.45M', change: 12.5, icon: 'trending-up', color: '#22c55e' },
  { title: 'Заказы', value: '1,284', change: 8.2, icon: 'shopping-cart', color: '#3b82f6' },
  { title: 'Пользователи', value: '18.2K', change: -2.4, icon: 'users', color: '#8b5cf6' },
  { title: 'Конверсия', value: '3.42%', change: 0.8, icon: 'percent', color: '#f59e0b' },
];

export const REVENUE_DATA = [
  { month: 'Янв', revenue: 1200000, orders: 845, visitors: 12400 },
  { month: 'Фев', revenue: 1350000, orders: 920, visitors: 13200 },
  { month: 'Мар', revenue: 1580000, orders: 1050, visitors: 15800 },
  { month: 'Апр', revenue: 1420000, orders: 980, visitors: 14600 },
  { month: 'Май', revenue: 1890000, orders: 1180, visitors: 17200 },
  { month: 'Июн', revenue: 2100000, orders: 1320, visitors: 19400 },
  { month: 'Июл', revenue: 1950000, orders: 1250, visitors: 18100 },
  { month: 'Авг', revenue: 2340000, orders: 1410, visitors: 21000 },
  { month: 'Сен', revenue: 2450000, orders: 1284, visitors: 18200 },
];

export const SALES_BY_CATEGORY = [
  { name: 'Электроника', value: 35, color: '#6366f1' },
  { name: 'Одежда', value: 25, color: '#8b5cf6' },
  { name: 'Аксессуары', value: 18, color: '#a78bfa' },
  { name: 'Книги', value: 12, color: '#c4b5fd' },
  { name: 'Прочее', value: 10, color: '#ddd6fe' },
];

export interface DashboardOrder {
  id: string;
  customer: string;
  email: string;
  total: number;
  status: 'delivered' | 'processing' | 'shipped' | 'cancelled';
  date: string;
  items: number;
}

export const DASHBOARD_ORDERS: DashboardOrder[] = [
  { id: 'ORD-001', customer: 'Александр Иванов', email: 'a.ivanov@mail.ru', total: 15490, status: 'delivered', date: '2024-09-24', items: 3 },
  { id: 'ORD-002', customer: 'Мария Петрова', email: 'm.petrova@gmail.com', total: 8990, status: 'processing', date: '2024-09-24', items: 1 },
  { id: 'ORD-003', customer: 'Дмитрий Козлов', email: 'd.kozlov@yandex.ru', total: 24990, status: 'shipped', date: '2024-09-23', items: 2 },
  { id: 'ORD-004', customer: 'Елена Сидорова', email: 'e.sidorova@mail.ru', total: 3290, status: 'delivered', date: '2024-09-23', items: 1 },
  { id: 'ORD-005', customer: 'Сергей Волков', email: 's.volkov@gmail.com', total: 11990, status: 'cancelled', date: '2024-09-22', items: 2 },
  { id: 'ORD-006', customer: 'Анна Новикова', email: 'a.novikova@yandex.ru', total: 6990, status: 'processing', date: '2024-09-22', items: 1 },
  { id: 'ORD-007', customer: 'Павел Морозов', email: 'p.morozov@mail.ru', total: 19980, status: 'shipped', date: '2024-09-21', items: 4 },
  { id: 'ORD-008', customer: 'Ольга Зайцева', email: 'o.zaytseva@gmail.com', total: 4490, status: 'delivered', date: '2024-09-21', items: 1 },
];

export interface DashboardUser {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'active' | 'inactive';
  lastLogin: string;
  orders: number;
}

export const DASHBOARD_USERS: DashboardUser[] = [
  { id: 1, name: 'Александр Иванов', email: 'a.ivanov@mail.ru', role: 'admin', status: 'active', lastLogin: '2024-09-24', orders: 45 },
  { id: 2, name: 'Мария Петрова', email: 'm.petrova@gmail.com', role: 'editor', status: 'active', lastLogin: '2024-09-24', orders: 12 },
  { id: 3, name: 'Дмитрий Козлов', email: 'd.kozlov@yandex.ru', role: 'viewer', status: 'active', lastLogin: '2024-09-23', orders: 28 },
  { id: 4, name: 'Елена Сидорова', email: 'e.sidorova@mail.ru', role: 'viewer', status: 'inactive', lastLogin: '2024-09-15', orders: 5 },
  { id: 5, name: 'Сергей Волков', email: 's.volkov@gmail.com', role: 'editor', status: 'active', lastLogin: '2024-09-22', orders: 34 },
];

export const NOTIFICATIONS = [
  { id: 1, text: 'Новый заказ ORD-009 на сумму ₽12,490', time: '5 мин назад', type: 'order' as const },
  { id: 2, text: 'Пользователь Анна Новикова зарегистрировалась', time: '15 мин назад', type: 'user' as const },
  { id: 3, text: 'Товар «Наушники Pro» заканчивается на складе', time: '1 ч назад', type: 'warning' as const },
  { id: 4, text: 'Заказ ORD-003 доставлен', time: '2 ч назад', type: 'success' as const },
  { id: 5, text: 'Обновление системы запланировано на 03:00', time: '3 ч назад', type: 'info' as const },
];
