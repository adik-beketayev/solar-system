import { tr } from '../i18n';
import { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Star, Clock, Heart, Play, X, ChevronLeft, ChevronRight, Film, Bookmark } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { MOVIES, MOVIE_GENRES } from '../data/movies';
import { useStreamingStore } from '../store';
import './EarthPage.css';

export default function EarthPage() {
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState(tr("Все"));
  const [selectedMovie, setSelectedMovie] = useState<number | null>(null);
  const [showPlayer, setShowPlayer] = useState(false);
  const { favorites, watchHistory, toggleFavorite, addToHistory } = useStreamingStore();

  const filteredMovies = useMemo(() => {
    return MOVIES.filter(m => {
      const matchSearch = m.title.toLowerCase().includes(search.toLowerCase());
      const matchGenre = genre === tr("Все") || m.genre.includes(genre);
      return matchSearch && matchGenre;
    });
  }, [search, genre]);

  const heroMovie = MOVIES[0];
  const movie = selectedMovie ? MOVIES.find(m => m.id === selectedMovie) : null;
  const favoriteMovies = MOVIES.filter(m => favorites.includes(m.id));
  const historyMovies = MOVIES.filter(m => watchHistory.includes(m.id));

  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: dir * 300, behavior: 'smooth' });
  };

  return (
    <PageWrapper accentColor="#4fc3f7" bgColor="#08080f">
      <div className="earth-page">
        {/* Hero Banner */}
        <div className="earth-hero" style={{ backgroundImage: `url(${heroMovie.backdrop})` }}>
          <div className="earth-hero-overlay" />
          <div className="earth-hero-content">
            <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
              {heroMovie.title}
            </motion.h1>
            <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="earth-hero-desc">
              {heroMovie.description}
            </motion.p>
            <motion.div className="earth-hero-meta" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
              <span><Star size={14} fill="#f59e0b" color="#f59e0b" /> {heroMovie.rating}</span>
              <span>{heroMovie.year}</span>
              <span>{heroMovie.duration}</span>
              <span>{heroMovie.genre.join(', ')}</span>
            </motion.div>
            <motion.div className="earth-hero-actions" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}>
              <button className="earth-play-btn" onClick={() => { setSelectedMovie(heroMovie.id); setShowPlayer(true); addToHistory(heroMovie.id); }}>
                <Play size={20} fill="white" />{" " + tr("Смотреть")}</button>
              <button className="earth-info-btn" onClick={() => setSelectedMovie(heroMovie.id)}>{tr("Подробнее")}</button>
            </motion.div>
          </div>
        </div>

        {/* Search and Genres */}
        <div className="earth-toolbar">
          <div className="earth-search">
            <Search size={18} />
            <input placeholder={tr("Поиск фильмов...")} value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="earth-genres">
            {MOVIE_GENRES.map(g => (
              <button key={g} className={`earth-genre-btn ${genre === g ? 'active' : ''}`} onClick={() => setGenre(g)}>
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Movie Carousel - All Movies */}
        <section className="earth-section">
          <h2 className="earth-section-title">
            <Film size={20} />{" " + tr("Все фильмы")}</h2>
          <div className="earth-carousel-wrap">
            <button className="earth-scroll-btn left" onClick={() => scroll(-1)}><ChevronLeft size={20} /></button>
            <div className="earth-carousel" ref={scrollRef}>
              {filteredMovies.map(m => (
                <motion.div key={m.id} className="earth-poster-card" whileHover={{ scale: 1.05 }} onClick={() => setSelectedMovie(m.id)}>
                  <img src={m.poster} alt={m.title} loading="lazy" />
                  <div className="earth-poster-info">
                    <h4>{m.title}</h4>
                    <span>{m.year} · <Star size={12} fill="#f59e0b" color="#f59e0b" /> {m.rating}</span>
                  </div>
                  <button className="earth-poster-fav" onClick={e => { e.stopPropagation(); toggleFavorite(m.id); }} aria-label={tr("В избранное")}>
                    <Heart size={16} fill={favorites.includes(m.id) ? '#ef4444' : 'none'} color={favorites.includes(m.id) ? '#ef4444' : '#8888a8'} />
                  </button>
                </motion.div>
              ))}
            </div>
            <button className="earth-scroll-btn right" onClick={() => scroll(1)}><ChevronRight size={20} /></button>
          </div>
        </section>

        {/* Favorites */}
        {favoriteMovies.length > 0 && (
          <section className="earth-section">
            <h2 className="earth-section-title"><Bookmark size={20} />{" " + tr("Избранное")}</h2>
            <div className="earth-carousel">
              {favoriteMovies.map(m => (
                <motion.div key={m.id} className="earth-poster-card" whileHover={{ scale: 1.05 }} onClick={() => setSelectedMovie(m.id)}>
                  <img src={m.poster} alt={m.title} />
                  <div className="earth-poster-info"><h4>{m.title}</h4></div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* History */}
        {historyMovies.length > 0 && (
          <section className="earth-section">
            <h2 className="earth-section-title"><Clock size={20} />{" " + tr("История просмотра")}</h2>
            <div className="earth-carousel">
              {historyMovies.map(m => (
                <motion.div key={m.id} className="earth-poster-card small" whileHover={{ scale: 1.05 }} onClick={() => setSelectedMovie(m.id)}>
                  <img src={m.poster} alt={m.title} />
                  <div className="earth-poster-info"><h4>{m.title}</h4></div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Movie Detail Modal */}
        <AnimatePresence>
          {movie && !showPlayer && (
            <motion.div className="earth-modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedMovie(null)}>
              <motion.div className="earth-modal" initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }} onClick={e => e.stopPropagation()}>
                <button className="earth-modal-close" onClick={() => setSelectedMovie(null)}><X size={20} /></button>
                <div className="earth-modal-backdrop" style={{ backgroundImage: `url(${movie.backdrop})` }}>
                  <div className="earth-modal-backdrop-overlay" />
                </div>
                <div className="earth-modal-content">
                  <div className="earth-modal-poster">
                    <img src={movie.poster} alt={movie.title} />
                  </div>
                  <div className="earth-modal-info">
                    <h2>{movie.title}</h2>
                    <div className="earth-hero-meta">
                      <span><Star size={14} fill="#f59e0b" color="#f59e0b" /> {movie.rating}</span>
                      <span>{movie.year}</span>
                      <span>{movie.duration}</span>
                    </div>
                    <div className="earth-modal-genres">
                      {movie.genre.map(g => <span key={g} className="earth-modal-genre">{g}</span>)}
                    </div>
                    <p className="earth-modal-desc">{movie.description}</p>
                    <p className="earth-modal-crew"><strong>{tr("Режиссёр:")}</strong> {movie.director}</p>
                    <p className="earth-modal-crew"><strong>{tr("В ролях:")}</strong> {movie.cast.join(', ')}</p>
                    <div className="earth-modal-actions">
                      <button className="earth-play-btn" onClick={() => { setShowPlayer(true); addToHistory(movie.id); }}>
                        <Play size={18} fill="white" />{" " + tr("Смотреть")}</button>
                      <button className={`earth-fav-btn ${favorites.includes(movie.id) ? 'active' : ''}`} onClick={() => toggleFavorite(movie.id)}>
                        <Heart size={18} fill={favorites.includes(movie.id) ? '#ef4444' : 'none'} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Video Player */}
        <AnimatePresence>
          {showPlayer && movie && (
            <motion.div className="earth-player-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <button className="earth-player-close" onClick={() => setShowPlayer(false)}><X size={24} /></button>
              <div className="earth-player">
                <div className="earth-player-placeholder">
                  <Play size={64} />
                  <h3>{movie.title}</h3>
                  <p>{tr("Демонстрационный режим — видео не загружено")}</p>
                  <p style={{fontSize:'0.8rem', color:'#555570'}}>{tr("В рабочей версии здесь будет полноценный видеоплеер")}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
}
