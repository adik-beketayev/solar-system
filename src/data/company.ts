import { escapeSvgText } from '../i18n';
import { tr } from '../i18n';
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
    <text x="400" y="250" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="24" fill="rgba(255,255,255,0.7)" font-weight="600">${escapeSvgText(title)}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const COMPANY_CASES: CompanyCase[] = [
  { id: 1, title: tr("Маркетплейс для ритейл-сети"), client: tr("RetailPro (демо)"), category: 'E-Commerce', image: makeCaseImage(tr("Маркетплейс"), 220), description: tr("Разработка высоконагруженного маркетплейса с каталогом 500K+ товаров, персональными рекомендациями и интеграцией с ERP-системами."), technologies: ['React', 'Node.js', 'PostgreSQL', 'Elasticsearch', 'Redis'], results: [tr("Рост конверсии на 34%"), tr("2M+ активных пользователей"), tr("99.9% uptime")] },
  { id: 2, title: tr("Мобильное приложение для финтеха"), client: tr("FinFlow (демо)"), category: 'FinTech', image: makeCaseImage('FinTech App', 280), description: tr("Мобильный банк нового поколения с биометрической аутентификацией, P2P-переводами и инвестиционным модулем."), technologies: ['React Native', 'TypeScript', 'Go', 'gRPC', 'Kubernetes'], results: [tr("500K+ скачиваний"), tr("Рейтинг 4.8 в App Store"), tr("Обработка 50K транзакций/мин")] },
  { id: 3, title: tr("Платформа онлайн-обучения"), client: tr("EduTech (демо)"), category: 'EdTech', image: makeCaseImage('EdTech Platform', 160), description: tr("LMS-платформа с видеостримингом, интерактивными заданиями, геймификацией и аналитикой успеваемости."), technologies: ['Next.js', 'Python', 'WebRTC', 'MongoDB', 'AWS'], results: [tr("200K+ студентов"), tr("15K+ часов контента"), tr("Средний NPS 72")] },
  { id: 4, title: tr("IoT-панель мониторинга"), client: tr("SmartFactory (демо)"), category: 'IoT', image: makeCaseImage('IoT Dashboard', 40), description: tr("Real-time мониторинг промышленного оборудования с предиктивной аналитикой и алертингом."), technologies: ['Vue.js', 'InfluxDB', 'MQTT', 'TensorFlow', 'Grafana'], results: [tr("Снижение простоев на 45%"), tr("10K+ датчиков"), tr("Экономия ₽120M/год")] },
];

export const TEAM_MEMBERS: TeamMember[] = [
  { id: 1, name: tr("Александр Волков"), role: tr("CEO & Founder"), avatar: makeAvatar(tr("Александр Волков"), 220), bio: tr("15 лет в IT. Бывший CTO крупного банка. Специализация: архитектура, стратегия.") },
  { id: 2, name: tr("Мария Светлова"), role: 'CTO', avatar: makeAvatar(tr("Мария Светлова"), 280), bio: tr("Full-stack эксперт. Rust, Go, TypeScript. Обожает распределённые системы.") },
  { id: 3, name: tr("Дмитрий Орлов"), role: tr("Lead Designer"), avatar: makeAvatar(tr("Дмитрий Орлов"), 340), bio: tr("UI/UX визионер. Создал дизайн-системы для 20+ продуктов.") },
  { id: 4, name: tr("Елена Козлова"), role: tr("Head of Engineering"), avatar: makeAvatar(tr("Елена Козлова"), 120), bio: tr("Руководит командой из 40+ инженеров. Эксперт в DevOps и SRE.") },
  { id: 5, name: tr("Игорь Смирнов"), role: tr("ML Engineer Lead"), avatar: makeAvatar(tr("Игорь Смирнов"), 180), bio: tr("PhD в Computer Science. Специализация: NLP и computer vision.") },
  { id: 6, name: tr("Анна Петрова"), role: tr("Product Manager"), avatar: makeAvatar(tr("Анна Петрова"), 40), bio: tr("Запустила 12 продуктов. Сертифицированный Scrum Master и PMP.") },
];

export const SERVICES = [
  { icon: 'code', title: tr("Веб-разработка"), desc: tr("Высокопроизводительные веб-приложения на React, Next.js, Vue.js") },
  { icon: 'smartphone', title: tr("Мобильная разработка"), desc: tr("Кросс-платформенные приложения на React Native и Flutter") },
  { icon: 'server', title: tr("Backend & API"), desc: tr("Масштабируемые API на Node.js, Go, Python с микросервисной архитектурой") },
  { icon: 'brain', title: tr("AI & ML"), desc: tr("Интеграция ML-моделей, NLP, компьютерное зрение и рекомендательные системы") },
  { icon: 'cloud', title: tr("DevOps & Cloud"), desc: tr("CI/CD, Kubernetes, AWS/GCP, мониторинг и автоматизация") },
  { icon: 'shield', title: tr("Кибербезопасность"), desc: tr("Аудит безопасности, пентестинг, SAST/DAST и compliance") },
];

export const TESTIMONIALS = [
  { name: tr("Анонимный клиент (демо)"), role: 'CTO', company: tr("Компания A"), text: tr("Команда показала высокий уровень профессионализма. Проект был сдан в срок и с отличным качеством. Это демонстрационный отзыв.") },
  { name: tr("Анонимный клиент (демо)"), role: 'CEO', company: tr("Компания B"), text: tr("Сотрудничество превзошло наши ожидания. Особенно впечатлила архитектура решения и внимание к деталям. Это демонстрационный отзыв.") },
  { name: tr("Анонимный клиент (демо)"), role: tr("Product Owner"), company: tr("Компания C"), text: tr("Быстрая коммуникация, прозрачные процессы и сильная техническая экспертиза. Рекомендуем. Это демонстрационный отзыв.") },
];

export const TECH_STACK = [
  'React', 'TypeScript', 'Next.js', 'Node.js', 'Python', 'Go', 'PostgreSQL', 'MongoDB',
  'Redis', 'Kubernetes', 'Docker', 'AWS', 'GraphQL', 'gRPC', 'TensorFlow', 'Figma',
];

export const PROCESS_STEPS = [
  { step: 1, title: tr("Исследование"), desc: tr("Анализ требований, аудит, исследование рынка и пользователей") },
  { step: 2, title: tr("Проектирование"), desc: tr("Архитектура, прототипы, дизайн-система и техническое решение") },
  { step: 3, title: tr("Разработка"), desc: tr("Итеративная разработка с code review, тестированием и CI/CD") },
  { step: 4, title: tr("Запуск"), desc: tr("Деплой, мониторинг, документация и техническая поддержка") },
];

export const FAQ_ITEMS = [
  { q: tr("Какие технологии вы используете?"), a: tr("Мы работаем с широким стеком: React, Next.js, Vue.js, Node.js, Go, Python, PostgreSQL, MongoDB, Redis, Kubernetes и многими другими технологиями.") },
  { q: tr("Сколько стоит разработка проекта?"), a: tr("Стоимость зависит от сложности, сроков и объёма работ. Мы предоставляем детальную оценку после анализа требований. Это демонстрационный сайт.") },
  { q: tr("Какие сроки разработки?"), a: tr("MVP обычно занимает 2-4 месяца, полноценный продукт — 4-8 месяцев. Точные сроки обсуждаются индивидуально.") },
  { q: tr("Вы предоставляете поддержку после запуска?"), a: tr("Да, мы предлагаем различные SLA для технической поддержки, мониторинга и развития продукта.") },
];
