import type { CompanyCase, TeamMember } from '../types';

function makeAvatar(name: string, hue: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:hsl(${hue},50%,40%)"/>
      <stop offset="100%" style="stop-color:hsl(${hue+30},40%,25%)"/>
    </linearGradient></defs>
    <rect width="200" height="200" fill="url(#g)" rx="100"/>
    <text x="100" y="105" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="48" fill="white" font-weight="600">${name.split(' ').map(n=>n[0]).join('')}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function makeCaseImage(title: string, hue: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:hsl(${hue},55%,20%)"/>
      <stop offset="100%" style="stop-color:hsl(${hue+50},45%,10%)"/>
    </linearGradient></defs>
    <rect width="800" height="500" fill="url(#g)" rx="12"/>
    <text x="400" y="250" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="24" fill="rgba(255,255,255,0.7)" font-weight="600">${title}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const COMPANY_CASES: CompanyCase[] = [
  { id: 1, title: 'Маркетплейс для ритейл-сети', client: 'RetailPro (демо)', category: 'E-Commerce', image: makeCaseImage('Маркетплейс', 220), description: 'Разработка высоконагруженного маркетплейса с каталогом 500K+ товаров, персональными рекомендациями и интеграцией с ERP-системами.', technologies: ['React', 'Node.js', 'PostgreSQL', 'Elasticsearch', 'Redis'], results: ['Рост конверсии на 34%', '2M+ активных пользователей', '99.9% uptime'] },
  { id: 2, title: 'Мобильное приложение для финтеха', client: 'FinFlow (демо)', category: 'FinTech', image: makeCaseImage('FinTech App', 280), description: 'Мобильный банк нового поколения с биометрической аутентификацией, P2P-переводами и инвестиционным модулем.', technologies: ['React Native', 'TypeScript', 'Go', 'gRPC', 'Kubernetes'], results: ['500K+ скачиваний', 'Рейтинг 4.8 в App Store', 'Обработка 50K транзакций/мин'] },
  { id: 3, title: 'Платформа онлайн-обучения', client: 'EduTech (демо)', category: 'EdTech', image: makeCaseImage('EdTech Platform', 160), description: 'LMS-платформа с видеостримингом, интерактивными заданиями, геймификацией и аналитикой успеваемости.', technologies: ['Next.js', 'Python', 'WebRTC', 'MongoDB', 'AWS'], results: ['200K+ студентов', '15K+ часов контента', 'Средний NPS 72'] },
  { id: 4, title: 'IoT-панель мониторинга', client: 'SmartFactory (демо)', category: 'IoT', image: makeCaseImage('IoT Dashboard', 40), description: 'Real-time мониторинг промышленного оборудования с предиктивной аналитикой и алертингом.', technologies: ['Vue.js', 'InfluxDB', 'MQTT', 'TensorFlow', 'Grafana'], results: ['Снижение простоев на 45%', '10K+ датчиков', 'Экономия ₽120M/год'] },
];

export const TEAM_MEMBERS: TeamMember[] = [
  { id: 1, name: 'Александр Волков', role: 'CEO & Founder', avatar: makeAvatar('Александр Волков', 220), bio: '15 лет в IT. Бывший CTO крупного банка. Специализация: архитектура, стратегия.' },
  { id: 2, name: 'Мария Светлова', role: 'CTO', avatar: makeAvatar('Мария Светлова', 280), bio: 'Full-stack эксперт. Rust, Go, TypeScript. Обожает распределённые системы.' },
  { id: 3, name: 'Дмитрий Орлов', role: 'Lead Designer', avatar: makeAvatar('Дмитрий Орлов', 340), bio: 'UI/UX визионер. Создал дизайн-системы для 20+ продуктов.' },
  { id: 4, name: 'Елена Козлова', role: 'Head of Engineering', avatar: makeAvatar('Елена Козлова', 120), bio: 'Руководит командой из 40+ инженеров. Эксперт в DevOps и SRE.' },
  { id: 5, name: 'Игорь Смирнов', role: 'ML Engineer Lead', avatar: makeAvatar('Игорь Смирнов', 180), bio: 'PhD в Computer Science. Специализация: NLP и computer vision.' },
  { id: 6, name: 'Анна Петрова', role: 'Product Manager', avatar: makeAvatar('Анна Петрова', 40), bio: 'Запустила 12 продуктов. Сертифицированный Scrum Master и PMP.' },
];

export const SERVICES = [
  { icon: 'code', title: 'Веб-разработка', desc: 'Высокопроизводительные веб-приложения на React, Next.js, Vue.js' },
  { icon: 'smartphone', title: 'Мобильная разработка', desc: 'Кросс-платформенные приложения на React Native и Flutter' },
  { icon: 'server', title: 'Backend & API', desc: 'Масштабируемые API на Node.js, Go, Python с микросервисной архитектурой' },
  { icon: 'brain', title: 'AI & ML', desc: 'Интеграция ML-моделей, NLP, компьютерное зрение и рекомендательные системы' },
  { icon: 'cloud', title: 'DevOps & Cloud', desc: 'CI/CD, Kubernetes, AWS/GCP, мониторинг и автоматизация' },
  { icon: 'shield', title: 'Кибербезопасность', desc: 'Аудит безопасности, пентестинг, SAST/DAST и compliance' },
];

export const TESTIMONIALS = [
  { name: 'Анонимный клиент (демо)', role: 'CTO', company: 'Компания A', text: 'Команда показала высокий уровень профессионализма. Проект был сдан в срок и с отличным качеством. Это демонстрационный отзыв.' },
  { name: 'Анонимный клиент (демо)', role: 'CEO', company: 'Компания B', text: 'Сотрудничество превзошло наши ожидания. Особенно впечатлила архитектура решения и внимание к деталям. Это демонстрационный отзыв.' },
  { name: 'Анонимный клиент (демо)', role: 'Product Owner', company: 'Компания C', text: 'Быстрая коммуникация, прозрачные процессы и сильная техническая экспертиза. Рекомендуем. Это демонстрационный отзыв.' },
];

export const TECH_STACK = [
  'React', 'TypeScript', 'Next.js', 'Node.js', 'Python', 'Go', 'PostgreSQL', 'MongoDB',
  'Redis', 'Kubernetes', 'Docker', 'AWS', 'GraphQL', 'gRPC', 'TensorFlow', 'Figma',
];

export const PROCESS_STEPS = [
  { step: 1, title: 'Исследование', desc: 'Анализ требований, аудит, исследование рынка и пользователей' },
  { step: 2, title: 'Проектирование', desc: 'Архитектура, прототипы, дизайн-система и техническое решение' },
  { step: 3, title: 'Разработка', desc: 'Итеративная разработка с code review, тестированием и CI/CD' },
  { step: 4, title: 'Запуск', desc: 'Деплой, мониторинг, документация и техническая поддержка' },
];

export const FAQ_ITEMS = [
  { q: 'Какие технологии вы используете?', a: 'Мы работаем с широким стеком: React, Next.js, Vue.js, Node.js, Go, Python, PostgreSQL, MongoDB, Redis, Kubernetes и многими другими технологиями.' },
  { q: 'Сколько стоит разработка проекта?', a: 'Стоимость зависит от сложности, сроков и объёма работ. Мы предоставляем детальную оценку после анализа требований. Это демонстрационный сайт.' },
  { q: 'Какие сроки разработки?', a: 'MVP обычно занимает 2-4 месяца, полноценный продукт — 4-8 месяцев. Точные сроки обсуждаются индивидуально.' },
  { q: 'Вы предоставляете поддержку после запуска?', a: 'Да, мы предлагаем различные SLA для технической поддержки, мониторинга и развития продукта.' },
];
