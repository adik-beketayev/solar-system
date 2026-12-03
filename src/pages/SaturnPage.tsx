import { tr } from '../i18n';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Smartphone, Server, Brain, Cloud, Shield, ArrowRight, Star, CheckCircle, ChevronDown, Send, Mail, Phone, MapPin, Building2 } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { COMPANY_CASES, TEAM_MEMBERS, SERVICES, TESTIMONIALS, TECH_STACK, PROCESS_STEPS, FAQ_ITEMS } from '../data/company';
import './SaturnPage.css';

const serviceIcons: Record<string, React.ReactNode> = {
  code: <Code size={24} />, smartphone: <Smartphone size={24} />, server: <Server size={24} />,
  brain: <Brain size={24} />, cloud: <Cloud size={24} />, shield: <Shield size={24} />,
};

export default function SaturnPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);
  const [selectedCase, setSelectedCase] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSent(true);
    setTimeout(() => setFormSent(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-50px' }, transition: { duration: 0.5 } };

  const caseDetail = selectedCase ? COMPANY_CASES.find(c => c.id === selectedCase) : null;

  return (
    <PageWrapper accentColor="#ffd54f" bgColor="#08080c">
      <div className="saturn-page">
        {/* Hero */}
        <section className="saturn-hero">
          <div className="saturn-hero-bg" />
          <motion.div className="saturn-hero-content" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="saturn-hero-badge"><Building2 size={14} />{" " + tr("Демонстрационный сайт IT-компании")}</span>
            <h1>{tr("Создаём") + " "}<span className="saturn-gradient">{tr("цифровые продукты")}</span>{" " + tr("мирового уровня")}</h1>
            <p>{tr("Команда экспертов в разработке, дизайне и DevOps. От идеи до масштабирования — мы превращаем сложные задачи в элегантные решения.")}</p>
            <div className="saturn-hero-btns">
              <a href="#contact" className="saturn-btn primary">{tr("Обсудить проект")}</a>
              <a href="#cases" className="saturn-btn secondary">{tr("Наши кейсы") + " "}<ArrowRight size={16} /></a>
            </div>
          </motion.div>
        </section>

        {/* Services */}
        <section className="saturn-section" id="services">
          <motion.div {...fadeUp}><span className="saturn-section-label">{tr("Услуги")}</span><h2>{tr("Что мы делаем")}</h2></motion.div>
          <div className="saturn-services-grid">
            {SERVICES.map((s, i) => (
              <motion.div key={s.title} className="saturn-service-card" {...fadeUp} transition={{ delay: i * 0.1, duration: 0.5 }}>
                <div className="saturn-service-icon">{serviceIcons[s.icon]}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="saturn-section">
          <motion.div {...fadeUp}><span className="saturn-section-label">{tr("Технологии")}</span><h2>{tr("Наш стек")}</h2></motion.div>
          <motion.div className="saturn-tech-grid" {...fadeUp}>
            {TECH_STACK.map(t => <span key={t} className="saturn-tech-tag">{t}</span>)}
          </motion.div>
        </section>

        {/* Cases */}
        <section className="saturn-section" id="cases">
          <motion.div {...fadeUp}><span className="saturn-section-label">{tr("Портфолио")}</span><h2>{tr("Наши кейсы")}</h2></motion.div>
          <div className="saturn-cases-grid">
            {COMPANY_CASES.map((c, i) => (
              <motion.div key={c.id} className="saturn-case-card" {...fadeUp} transition={{ delay: i * 0.1 }} onClick={() => setSelectedCase(c.id)}>
                <img src={c.image} alt={c.title} loading="lazy" />
                <div className="saturn-case-body">
                  <span className="saturn-case-category">{c.category}</span>
                  <h3>{c.title}</h3>
                  <p>{c.client}</p>
                  <span className="saturn-case-link">{tr("Подробнее") + " "}<ArrowRight size={14} /></span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Case Detail Modal */}
        {caseDetail && (
          <div className="saturn-modal-overlay" onClick={() => setSelectedCase(null)}>
            <motion.div className="saturn-modal" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={e => e.stopPropagation()}>
              <button className="saturn-modal-close" onClick={() => setSelectedCase(null)}>✕</button>
              <img src={caseDetail.image} alt={caseDetail.title} className="saturn-modal-img" />
              <div className="saturn-modal-body">
                <span className="saturn-case-category">{caseDetail.category}</span>
                <h2>{caseDetail.title}</h2>
                <p className="saturn-modal-client">{caseDetail.client}</p>
                <p>{caseDetail.description}</p>
                <h4>{tr("Технологии")}</h4>
                <div className="saturn-modal-tags">{caseDetail.technologies.map(t => <span key={t}>{t}</span>)}</div>
                <h4>{tr("Результаты")}</h4>
                <ul>{caseDetail.results.map(r => <li key={r}><CheckCircle size={14} color="#22c55e" /> {r}</li>)}</ul>
              </div>
            </motion.div>
          </div>
        )}

        {/* Process */}
        <section className="saturn-section">
          <motion.div {...fadeUp}><span className="saturn-section-label">{tr("Процесс")}</span><h2>{tr("Как мы работаем")}</h2></motion.div>
          <div className="saturn-process-grid">
            {PROCESS_STEPS.map((s, i) => (
              <motion.div key={s.step} className="saturn-process-step" {...fadeUp} transition={{ delay: i * 0.15 }}>
                <div className="saturn-process-num">{s.step}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="saturn-section">
          <motion.div {...fadeUp}><span className="saturn-section-label">{tr("Команда")}</span><h2>{tr("Наши эксперты")}</h2></motion.div>
          <div className="saturn-team-grid">
            {TEAM_MEMBERS.map((m, i) => (
              <motion.div key={m.id} className="saturn-team-card" {...fadeUp} transition={{ delay: i * 0.1 }}>
                <img src={m.avatar} alt={m.name} />
                <h3>{m.name}</h3>
                <span className="saturn-team-role">{m.role}</span>
                <p>{m.bio}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="saturn-section">
          <motion.div {...fadeUp}><span className="saturn-section-label">{tr("Отзывы")}</span><h2>{tr("Что говорят клиенты")}</h2></motion.div>
          <div className="saturn-testimonials">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={i} className="saturn-testimonial" {...fadeUp} transition={{ delay: i * 0.1 }}>
                <div className="saturn-stars">{Array(5).fill(0).map((_, j) => <Star key={j} size={14} fill="#ffd54f" color="#ffd54f" />)}</div>
                <p>"{t.text}"</p>
                <div className="saturn-testimonial-author">
                  <strong>{t.name}</strong>
                  <span>{t.role}, {t.company}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="saturn-section">
          <motion.div {...fadeUp}><span className="saturn-section-label">{tr("FAQ")}</span><h2>{tr("Часто задаваемые вопросы")}</h2></motion.div>
          <div className="saturn-faq">
            {FAQ_ITEMS.map((item, i) => (
              <motion.div key={i} className={`saturn-faq-item ${openFaq === i ? 'open' : ''}`} {...fadeUp}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{item.q}</span>
                  <ChevronDown size={18} />
                </button>
                {openFaq === i && <p>{item.a}</p>}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="saturn-section" id="contact">
          <motion.div {...fadeUp}><span className="saturn-section-label">{tr("Контакты")}</span><h2>{tr("Свяжитесь с нами")}</h2></motion.div>
          <div className="saturn-contact-grid">
            <motion.form className="saturn-form" onSubmit={handleSubmit} {...fadeUp}>
              <input type="text" placeholder={tr("Ваше имя")} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
              <input type="email" placeholder={tr("Email")} value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
              <textarea placeholder={tr("Расскажите о вашем проекте")} rows={5} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} required />
              <button type="submit" className="saturn-btn primary">
                <Send size={16} />{" " + tr("Отправить (демо)")}</button>
              {formSent && <p className="saturn-form-success"><CheckCircle size={16} />{" " + tr("Сообщение отправлено (демонстрация)")}</p>}
            </motion.form>
            <motion.div className="saturn-contact-info" {...fadeUp}>
              <div className="saturn-contact-item"><Mail size={18} />{" " + tr("info@demo-company.ru (демо)")}</div>
              <div className="saturn-contact-item"><Phone size={18} />{" " + tr("+7 (000) 000-00-00 (демо)")}</div>
              <div className="saturn-contact-item"><MapPin size={18} />{" " + tr("Москва, Россия (демо)")}</div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="saturn-footer">
          <p>{tr("© 2024 TechCraft (демо) — Демонстрационный сайт IT-компании")}</p>
        </footer>
      </div>
    </PageWrapper>
  );
}
