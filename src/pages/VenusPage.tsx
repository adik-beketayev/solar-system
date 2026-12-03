import { tr, locale } from '../i18n';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Star, Clock, Users, BookOpen, CheckCircle, Circle, Play, FileText, HelpCircle, X, GraduationCap } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { COURSES, COURSE_CATEGORIES, COURSE_LEVELS } from '../data/courses';
import { useCourseStore } from '../store';
import './VenusPage.css';

export default function VenusPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(tr("Все"));
  const [level, setLevel] = useState(tr("Все"));
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'catalog' | 'my'>('catalog');

  const { completedLessons, enrolledCourses, markLessonComplete, enrollCourse, getCourseProgress } = useCourseStore();

  const filteredCourses = useMemo(() => {
    return COURSES.filter(c => {
      const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.instructor.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === tr("Все") || c.category === category;
      const matchLevel = level === tr("Все") || c.level === level;
      return matchSearch && matchCategory && matchLevel;
    });
  }, [search, category, level]);

  const myCourses = COURSES.filter(c => enrolledCourses.includes(c.id));
  const course = selectedCourse ? COURSES.find(c => c.id === selectedCourse) : null;

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play size={14} />;
      case 'text': return <FileText size={14} />;
      case 'quiz': return <HelpCircle size={14} />;
      default: return <Circle size={14} />;
    }
  };

  return (
    <PageWrapper accentColor="#e8a87c" bgColor="#0d0a0f">
      <div className="venus-page">
        <header className="venus-header">
          <div className="venus-header-top">
            <h1 className="venus-logo">
              <GraduationCap size={24} />
              <span>Edu<span style={{color:'#e8a87c'}}>Planet</span></span>
            </h1>
            <div className="venus-search">
              <Search size={18} />
              <input placeholder={tr("Поиск курсов...")} value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="venus-tabs">
            <button className={`venus-tab ${activeTab === 'catalog' ? 'active' : ''}`} onClick={() => setActiveTab('catalog')}>
              <BookOpen size={16} />{" " + tr("Каталог")}</button>
            <button className={`venus-tab ${activeTab === 'my' ? 'active' : ''}`} onClick={() => setActiveTab('my')}>
              <GraduationCap size={16} />{" " + tr("Мои курсы (")}{myCourses.length})
            </button>
          </div>
        </header>

        {activeTab === 'catalog' && (
          <>
            <div className="venus-filters">
              <div className="venus-filter-group">
                {COURSE_CATEGORIES.map(cat => (
                  <button key={cat} className={`venus-filter-btn ${category === cat ? 'active' : ''}`} onClick={() => setCategory(cat)}>
                    {cat}
                  </button>
                ))}
              </div>
              <div className="venus-filter-group">
                {COURSE_LEVELS.map(lv => (
                  <button key={lv} className={`venus-filter-btn level ${level === lv ? 'active' : ''}`} onClick={() => setLevel(lv)}>
                    {lv}
                  </button>
                ))}
              </div>
            </div>

            <div className="venus-grid">
              {filteredCourses.length === 0 ? (
                <div className="venus-empty"><Search size={48} /><p>{tr("Курсы не найдены")}</p></div>
              ) : (
                filteredCourses.map(c => (
                  <motion.div key={c.id} className="venus-card" whileHover={{ y: -4 }} onClick={() => setSelectedCourse(c.id)}>
                    <img src={c.image} alt={c.title} className="venus-card-img" loading="lazy" />
                    <div className="venus-card-body">
                      <div className="venus-card-meta">
                        <span className="venus-card-category">{c.category}</span>
                        <span className="venus-card-level">{c.level}</span>
                      </div>
                      <h3>{c.title}</h3>
                      <div className="venus-card-instructor">
                        <img src={c.instructorAvatar} alt={c.instructor} />
                        <span>{c.instructor}</span>
                      </div>
                      <div className="venus-card-stats">
                        <span><Star size={14} fill="#f59e0b" color="#f59e0b" /> {c.rating}</span>
                        <span><Users size={14} /> {c.students.toLocaleString(locale)}</span>
                        <span><Clock size={14} /> {c.duration}</span>
                      </div>
                      {enrolledCourses.includes(c.id) && (
                        <div className="venus-progress-bar">
                          <div className="venus-progress-fill" style={{ width: `${getCourseProgress(c.id, c.lessons.length)}%` }} />
                          <span>{getCourseProgress(c.id, c.lessons.length)}%</span>
                        </div>
                      )}
                      <div className="venus-card-footer">
                        <span className="venus-card-price">₽{c.price.toLocaleString(locale)}</span>
                        {!enrolledCourses.includes(c.id) && (
                          <button className="venus-enroll-btn" onClick={e => { e.stopPropagation(); enrollCourse(c.id); }}>{tr("Записаться")}</button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </>
        )}

        {activeTab === 'my' && (
          <div className="venus-my-courses">
            {myCourses.length === 0 ? (
              <div className="venus-empty">
                <GraduationCap size={48} />
                <p>{tr("Вы пока не записаны на курсы")}</p>
                <button className="venus-enroll-btn" onClick={() => setActiveTab('catalog')}>{tr("Перейти в каталог")}</button>
              </div>
            ) : (
              myCourses.map(c => (
                <motion.div key={c.id} className="venus-my-card" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setSelectedCourse(c.id)}>
                  <img src={c.image} alt={c.title} />
                  <div className="venus-my-card-info">
                    <h3>{c.title}</h3>
                    <p>{c.instructor}</p>
                    <div className="venus-progress-bar large">
                      <div className="venus-progress-fill" style={{ width: `${getCourseProgress(c.id, c.lessons.length)}%` }} />
                      <span>{getCourseProgress(c.id, c.lessons.length)}{tr("% завершено")}</span>
                    </div>
                    <button className="venus-continue-btn">{tr("Продолжить обучение")}</button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}

        {/* Course Detail Modal */}
        <AnimatePresence>
          {course && (
            <motion.div className="venus-modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedCourse(null)}>
              <motion.div className="venus-modal" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={e => e.stopPropagation()}>
                <button className="venus-modal-close" onClick={() => setSelectedCourse(null)}><X size={20} /></button>
                <img src={course.image} alt={course.title} className="venus-modal-banner" />
                <div className="venus-modal-body">
                  <div className="venus-card-meta">
                    <span className="venus-card-category">{course.category}</span>
                    <span className="venus-card-level">{course.level}</span>
                  </div>
                  <h2>{course.title}</h2>
                  <div className="venus-card-instructor" style={{marginBottom:'0.5rem'}}>
                    <img src={course.instructorAvatar} alt={course.instructor} />
                    <span>{course.instructor}</span>
                  </div>
                  <p className="venus-modal-desc">{course.description}</p>
                  <div className="venus-card-stats">
                    <span><Star size={14} fill="#f59e0b" color="#f59e0b" /> {course.rating}</span>
                    <span><Users size={14} /> {course.students.toLocaleString(locale)}{" " + tr("студентов")}</span>
                    <span><Clock size={14} /> {course.duration}</span>
                    <span><BookOpen size={14} /> {course.lessons.length}{" " + tr("уроков")}</span>
                  </div>

                  {!enrolledCourses.includes(course.id) && (
                    <button className="venus-enroll-btn full" onClick={() => enrollCourse(course.id)}>{tr("Записаться — ₽")}{course.price.toLocaleString(locale)}
                    </button>
                  )}

                  {enrolledCourses.includes(course.id) && (
                    <div className="venus-progress-bar large" style={{marginBottom:'1rem'}}>
                      <div className="venus-progress-fill" style={{ width: `${getCourseProgress(course.id, course.lessons.length)}%` }} />
                      <span>{getCourseProgress(course.id, course.lessons.length)}%</span>
                    </div>
                  )}

                  <h3 className="venus-program-title">{tr("Программа курса")}</h3>
                  <div className="venus-lessons">
                    {course.lessons.map(lesson => {
                      const completed = (completedLessons[course.id] || []).includes(lesson.id);
                      return (
                        <div key={lesson.id} className={`venus-lesson ${completed ? 'completed' : ''}`}>
                          <div className="venus-lesson-left">
                            {completed ? <CheckCircle size={18} color="#22c55e" /> : getLessonIcon(lesson.type)}
                            <div>
                              <span className="venus-lesson-title">{lesson.title}</span>
                              <span className="venus-lesson-duration">{lesson.duration}</span>
                            </div>
                          </div>
                          {enrolledCourses.includes(course.id) && !completed && (
                            <button
                              className="venus-lesson-complete"
                              onClick={() => markLessonComplete(course.id, lesson.id)}
                            >{tr("Отметить")}</button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
}
