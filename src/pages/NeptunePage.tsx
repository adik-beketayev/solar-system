import { tr } from '../i18n';
import { useState, useMemo, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Repeat, Repeat1, Shuffle, Search, Heart, ListMusic, Music, Plus, Clock } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { TRACKS, PLAYLISTS, MUSIC_GENRES } from '../data/music';
import { useMusicStore } from '../store';
import './NeptunePage.css';

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function NeptunePage() {
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState(tr("Все"));
  const [tab, setTab] = useState<'library' | 'playlists' | 'favorites'>('library');
  const progressRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<number | null>(null);

  const {
    currentTrack, isPlaying, volume, shuffle, repeat, favorites, currentTime,
    setCurrentTrack, togglePlay, setVolume, toggleShuffle, cycleRepeat, toggleFavorite,
    setCurrentTime, nextTrack, prevTrack, setQueue,
  } = useMusicStore();

  const track = currentTrack ? TRACKS.find(t => t.id === currentTrack) : null;

  // Simulate playback
  useEffect(() => {
    if (isPlaying && track) {
      intervalRef.current = window.setInterval(() => {
        setCurrentTime(useMusicStore.getState().currentTime + 1);
        if (useMusicStore.getState().currentTime >= track.duration) {
          if (repeat === 'one') {
            setCurrentTime(0);
          } else {
            nextTrack();
          }
        }
      }, 1000);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying, currentTrack, repeat]);

  const filteredTracks = useMemo(() => {
    return TRACKS.filter(t => {
      const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.artist.toLowerCase().includes(search.toLowerCase());
      const matchGenre = genre === tr("Все") || t.genre === genre;
      return matchSearch && matchGenre;
    });
  }, [search, genre]);

  const favoriteTracks = TRACKS.filter(t => favorites.includes(t.id));

  const playTrack = (trackId: number, queue?: number[]) => {
    setCurrentTrack(trackId);
    setQueue(queue || TRACKS.map(t => t.id));
    if (!isPlaying) togglePlay();
  };

  const handleProgressClick = (e: React.MouseEvent) => {
    if (!progressRef.current || !track) return;
    const rect = progressRef.current.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    setCurrentTime(pct * track.duration);
  };

  return (
    <PageWrapper accentColor="#5c6bc0" bgColor="#0a0a18">
      <div className="neptune-page">
        {/* Sidebar */}
        <aside className="neptune-sidebar">
          <h1 className="neptune-logo">
            <Music size={22} />
            <span>Sound<span style={{color:'#5c6bc0'}}>Wave</span></span>
          </h1>
          <nav className="neptune-nav">
            <button className={`neptune-nav-btn ${tab === 'library' ? 'active' : ''}`} onClick={() => setTab('library')}>
              <ListMusic size={18} />{" " + tr("Библиотека")}</button>
            <button className={`neptune-nav-btn ${tab === 'playlists' ? 'active' : ''}`} onClick={() => setTab('playlists')}>
              <Plus size={18} />{" " + tr("Плейлисты")}</button>
            <button className={`neptune-nav-btn ${tab === 'favorites' ? 'active' : ''}`} onClick={() => setTab('favorites')}>
              <Heart size={18} />{" " + tr("Избранное (")}{favoriteTracks.length})
            </button>
          </nav>

          {/* Playlists */}
          {tab === 'playlists' && (
            <div className="neptune-playlist-list">
              {PLAYLISTS.map(pl => (
                <div key={pl.id} className="neptune-playlist-item" onClick={() => {
                  const trackIds = pl.tracks;
                  if (trackIds.length > 0) playTrack(trackIds[0], trackIds);
                }}>
                  <img src={pl.cover} alt={pl.name} />
                  <div>
                    <span className="neptune-pl-name">{pl.name}</span>
                    <span className="neptune-pl-count">{pl.tracks.length}{" " + tr("треков")}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Now Playing Mini */}
          {track && (
            <div className="neptune-now-playing-mini">
              <img src={track.cover} alt={track.title} />
              <div>
                <span className="neptune-mini-title">{track.title}</span>
                <span className="neptune-mini-artist">{track.artist}</span>
              </div>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="neptune-main">
          <div className="neptune-top">
            <div className="neptune-search">
              <Search size={18} />
              <input placeholder={tr("Поиск треков...")} value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className="neptune-genres">
              {MUSIC_GENRES.map(g => (
                <button key={g} className={`neptune-genre-btn ${genre === g ? 'active' : ''}`} onClick={() => setGenre(g)}>
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Track List */}
          {(tab === 'library' || tab === 'playlists') && (
            <div className="neptune-track-list">
              <div className="neptune-track-header">
                <span className="neptune-th-num">#</span>
                <span className="neptune-th-title">{tr("Название")}</span>
                <span className="neptune-th-album">{tr("Альбом")}</span>
                <span className="neptune-th-dur"><Clock size={14} /></span>
                <span className="neptune-th-fav"></span>
              </div>
              {filteredTracks.map((t, i) => (
                <div
                  key={t.id}
                  className={`neptune-track-row ${currentTrack === t.id ? 'playing' : ''}`}
                  onClick={() => playTrack(t.id)}
                >
                  <span className="neptune-track-num">
                    {currentTrack === t.id && isPlaying ? (
                      <div className="neptune-eq">
                        <span /><span /><span />
                      </div>
                    ) : (
                      i + 1
                    )}
                  </span>
                  <div className="neptune-track-info">
                    <img src={t.cover} alt={t.title} className="neptune-track-cover" />
                    <div>
                      <span className="neptune-track-title">{t.title}</span>
                      <span className="neptune-track-artist">{t.artist}</span>
                    </div>
                  </div>
                  <span className="neptune-track-album">{t.album}</span>
                  <span className="neptune-track-dur">{formatTime(t.duration)}</span>
                  <button
                    className={`neptune-track-fav ${favorites.includes(t.id) ? 'active' : ''}`}
                    onClick={e => { e.stopPropagation(); toggleFavorite(t.id); }}
                  >
                    <Heart size={14} fill={favorites.includes(t.id) ? '#5c6bc0' : 'none'} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Favorites */}
          {tab === 'favorites' && (
            <div className="neptune-track-list">
              {favoriteTracks.length === 0 ? (
                <div className="neptune-empty">
                  <Heart size={48} />
                  <p>{tr("Нет избранных треков")}</p>
                </div>
              ) : (
                favoriteTracks.map((t, i) => (
                  <div key={t.id} className={`neptune-track-row ${currentTrack === t.id ? 'playing' : ''}`} onClick={() => playTrack(t.id, favoriteTracks.map(x => x.id))}>
                    <span className="neptune-track-num">{i + 1}</span>
                    <div className="neptune-track-info">
                      <img src={t.cover} alt={t.title} className="neptune-track-cover" />
                      <div>
                        <span className="neptune-track-title">{t.title}</span>
                        <span className="neptune-track-artist">{t.artist}</span>
                      </div>
                    </div>
                    <span className="neptune-track-album">{t.album}</span>
                    <span className="neptune-track-dur">{formatTime(t.duration)}</span>
                    <button className="neptune-track-fav active" onClick={e => { e.stopPropagation(); toggleFavorite(t.id); }}>
                      <Heart size={14} fill="#5c6bc0" />
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </main>

        {/* Player Bar */}
        {track && (
          <motion.footer className="neptune-player" initial={{ y: 80 }} animate={{ y: 0 }}>
            <div className="neptune-player-track">
              <img src={track.cover} alt={track.title} className="neptune-player-cover" />
              <div>
                <span className="neptune-player-title">{track.title}</span>
                <span className="neptune-player-artist">{track.artist}</span>
              </div>
              <button className={`neptune-player-fav ${favorites.includes(track.id) ? 'active' : ''}`} onClick={() => toggleFavorite(track.id)}>
                <Heart size={16} fill={favorites.includes(track.id) ? '#5c6bc0' : 'none'} />
              </button>
            </div>

            <div className="neptune-player-center">
              <div className="neptune-player-controls">
                <button className={`neptune-ctrl ${shuffle ? 'active' : ''}`} onClick={toggleShuffle}><Shuffle size={16} /></button>
                <button className="neptune-ctrl" onClick={prevTrack}><SkipBack size={18} /></button>
                <button className="neptune-play-btn" onClick={togglePlay}>
                  {isPlaying ? <Pause size={20} fill="white" /> : <Play size={20} fill="white" />}
                </button>
                <button className="neptune-ctrl" onClick={nextTrack}><SkipForward size={18} /></button>
                <button className={`neptune-ctrl ${repeat !== 'off' ? 'active' : ''}`} onClick={cycleRepeat}>
                  {repeat === 'one' ? <Repeat1 size={16} /> : <Repeat size={16} />}
                </button>
              </div>
              <div className="neptune-player-progress">
                <span className="neptune-time">{formatTime(currentTime)}</span>
                <div className="neptune-progress-bar" ref={progressRef} onClick={handleProgressClick}>
                  <div className="neptune-progress-fill" style={{ width: `${(currentTime / track.duration) * 100}%` }} />
                </div>
                <span className="neptune-time">{formatTime(track.duration)}</span>
              </div>
            </div>

            <div className="neptune-player-right">
              <button className="neptune-ctrl" onClick={() => setVolume(volume > 0 ? 0 : 0.7)}>
                {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <input
                type="range" min={0} max={1} step={0.01} value={volume}
                onChange={e => setVolume(Number(e.target.value))}
                className="neptune-volume"
              />
            </div>
          </motion.footer>
        )}
      </div>
    </PageWrapper>
  );
}
