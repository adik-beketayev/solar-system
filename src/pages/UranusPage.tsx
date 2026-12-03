import { tr } from '../i18n';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Droplets, Wind, Gauge, Sunrise, Sunset, ThermometerSun, Eye, CloudRain, Cloud, Sun, CloudSnow, CloudLightning, Moon, MapPin } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { WEATHER_CITIES, AVAILABLE_CITIES } from '../data/weather';
import { useWeatherStore } from '../store';
import './UranusPage.css';

const weatherIcons: Record<string, React.ReactNode> = {
  'sunny': <Sun size={48} color="#ffd54f" />,
  'partly-cloudy': <Cloud size={48} color="#90caf9" />,
  'cloudy': <Cloud size={48} color="#78909c" />,
  'rainy': <CloudRain size={48} color="#42a5f5" />,
  'snowy': <CloudSnow size={48} color="#e0e0e0" />,
  'thunderstorm': <CloudLightning size={48} color="#ffd54f" />,
  'clear-night': <Moon size={48} color="#b0bec5" />,
};

const smallIcons: Record<string, React.ReactNode> = {
  'sunny': <Sun size={20} color="#ffd54f" />,
  'partly-cloudy': <Cloud size={20} color="#90caf9" />,
  'cloudy': <Cloud size={20} color="#78909c" />,
  'rainy': <CloudRain size={20} color="#42a5f5" />,
  'snowy': <CloudSnow size={20} color="#e0e0e0" />,
  'thunderstorm': <CloudLightning size={20} color="#ffd54f" />,
  'clear-night': <Moon size={20} color="#b0bec5" />,
};

export default function UranusPage() {
  const { unit, selectedCity, toggleUnit, setCity } = useWeatherStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const weather = WEATHER_CITIES[selectedCity];
  const toF = (c: number) => Math.round(c * 9/5 + 32);
  const displayTemp = (c: number) => unit === 'C' ? `${c}°C` : `${toF(c)}°F`;

  const filteredCities = AVAILABLE_CITIES.filter(c => c.toLowerCase().includes(searchQuery.toLowerCase()));

  if (!weather) return null;

  return (
    <PageWrapper accentColor="#80deea" bgColor="#0a1520">
      <div className="uranus-page">
        <div className="uranus-demo-badge">
          <Eye size={14} />{" " + tr("Demo Mode — данные не являются реальным прогнозом")}</div>

        {/* Header */}
        <header className="uranus-header">
          <div className="uranus-location" onClick={() => setShowSearch(true)}>
            <MapPin size={18} />
            <span>{weather.city}, {weather.country}</span>
          </div>
          <div className="uranus-header-right">
            <button className="uranus-unit-btn" onClick={toggleUnit}>
              °C / °F
            </button>
          </div>
        </header>

        {/* City Search */}
        {showSearch && (
          <motion.div className="uranus-search-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setShowSearch(false)}>
            <motion.div className="uranus-search-modal" initial={{ y: -20 }} animate={{ y: 0 }} onClick={e => e.stopPropagation()}>
              <div className="uranus-search-input">
                <Search size={18} />
                <input autoFocus placeholder={tr("Поиск города...")} value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
              </div>
              <div className="uranus-city-list">
                {filteredCities.map(city => (
                  <button key={city} className={`uranus-city-btn ${city === selectedCity ? 'active' : ''}`} onClick={() => { setCity(city); setShowSearch(false); setSearchQuery(''); }}>
                    <MapPin size={14} /> {city}
                  </button>
                ))}
                {filteredCities.length === 0 && <p className="uranus-no-results">{tr("Город не найден в демо-данных")}</p>}
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Main Weather */}
        <motion.div className="uranus-main" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="uranus-current">
            <div className="uranus-icon">{weatherIcons[weather.icon]}</div>
            <div className="uranus-temp">{displayTemp(weather.temp)}</div>
            <div className="uranus-desc">{weather.description}</div>
            <div className="uranus-feels">{tr("Ощущается как") + " "}{displayTemp(weather.feelsLike)}</div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="uranus-stats-grid">
          <div className="uranus-stat-card">
            <Droplets size={20} color="#42a5f5" />
            <div>
              <span className="uranus-stat-label">{tr("Влажность")}</span>
              <span className="uranus-stat-value">{weather.humidity}%</span>
            </div>
          </div>
          <div className="uranus-stat-card">
            <Wind size={20} color="#80deea" />
            <div>
              <span className="uranus-stat-label">{tr("Ветер")}</span>
              <span className="uranus-stat-value">{weather.wind}{" " + tr("м/с")}</span>
            </div>
          </div>
          <div className="uranus-stat-card">
            <Gauge size={20} color="#a5d6a7" />
            <div>
              <span className="uranus-stat-label">{tr("Давление")}</span>
              <span className="uranus-stat-value">{weather.pressure}{" " + tr("гПа")}</span>
            </div>
          </div>
          <div className="uranus-stat-card">
            <ThermometerSun size={20} color="#ffab91" />
            <div>
              <span className="uranus-stat-label">{tr("Ощущается")}</span>
              <span className="uranus-stat-value">{displayTemp(weather.feelsLike)}</span>
            </div>
          </div>
        </div>

        {/* Sunrise/Sunset */}
        <div className="uranus-sun-card">
          <div className="uranus-sun-item">
            <Sunrise size={24} color="#ffd54f" />
            <div>
              <span className="uranus-stat-label">{tr("Восход")}</span>
              <span className="uranus-stat-value">{weather.sunrise}</span>
            </div>
          </div>
          <div className="uranus-sun-divider" />
          <div className="uranus-sun-item">
            <Sunset size={24} color="#ff9800" />
            <div>
              <span className="uranus-stat-label">{tr("Закат")}</span>
              <span className="uranus-stat-value">{weather.sunset}</span>
            </div>
          </div>
        </div>

        {/* Hourly */}
        <section className="uranus-section">
          <h3>{tr("Почасовой прогноз")}</h3>
          <div className="uranus-hourly">
            {weather.hourly.map((h, i) => (
              <div key={i} className="uranus-hour-card">
                <span className="uranus-hour-time">{h.time}</span>
                {smallIcons[h.icon]}
                <span className="uranus-hour-temp">{displayTemp(h.temp)}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Weekly */}
        <section className="uranus-section">
          <h3>{tr("Прогноз на неделю")}</h3>
          <div className="uranus-weekly">
            {weather.weekly.map((d, i) => (
              <div key={i} className="uranus-day-card">
                <span className="uranus-day-name">{d.day}</span>
                {smallIcons[d.icon]}
                <span className="uranus-day-desc">{d.description}</span>
                <div className="uranus-day-temps">
                  <span className="uranus-temp-max">{displayTemp(d.tempMax)}</span>
                  <div className="uranus-temp-bar">
                    <div className="uranus-temp-bar-fill" style={{ width: `${((d.tempMax - d.tempMin) / 40) * 100}%` }} />
                  </div>
                  <span className="uranus-temp-min">{displayTemp(d.tempMin)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}
