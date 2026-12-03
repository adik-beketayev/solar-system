import { tr } from '../../i18n';
import { PLANETS } from '../../data/planets';
import { useSolarSystemStore } from '../../store';
import { Pause, Play, Eye, EyeOff, Tag, Gauge } from 'lucide-react';

interface HUDPanelProps {
  onNavigate: (route: string) => void;
  onPlanetSelect: (id: string) => void;
}

export default function HUDPanel({ onNavigate }: HUDPanelProps) {
  const {
    isPaused, togglePause,
    speedMultiplier, setSpeedMultiplier,
    showLabels, toggleLabels,
    showOrbits, toggleOrbits,
  } = useSolarSystemStore();

  const speeds = [0.5, 1, 2, 4];

  return (
    <>
      {/* Bottom planet bar */}
      <nav className="hud-container hud-bottom" aria-label={tr("Навигация по проектам")}>
        {PLANETS.map((planet) => (
          <button
            key={planet.id}
            className="hud-planet-btn"
            onClick={() => onNavigate(planet.route)}
            aria-label={`${planet.nameRu} — ${planet.projectNameRu}`}
          >
            <div className="hud-tooltip">
              <strong>{planet.projectNameRu}</strong>
            </div>
            <div
              className="hud-planet-dot"
              style={{
                background: planet.hasRings
                  ? `radial-gradient(circle, ${planet.color} 60%, transparent 61%), conic-gradient(from 0deg, ${planet.ringColor || '#d4a84b'}44, transparent, ${planet.ringColor || '#d4a84b'}44)`
                  : `radial-gradient(circle at 35% 35%, ${planet.color}, ${planet.emissiveColor})`,
                color: planet.color,
              }}
            />
            <span className="hud-planet-name">{planet.nameRu}</span>
          </button>
        ))}
      </nav>

      {/* Side controls */}
      <div className="hud-container hud-side">
        <button
          className={`hud-control-btn ${isPaused ? '' : 'active'}`}
          onClick={togglePause}
          title={isPaused ? tr("Возобновить") : tr("Пауза")}
          aria-label={isPaused ? tr("Возобновить анимацию") : tr("Поставить на паузу")}
        >
          {isPaused ? <Play size={16} /> : <Pause size={16} />}
        </button>
        <button
          className={`hud-control-btn ${showLabels ? 'active' : ''}`}
          onClick={toggleLabels}
          title={showLabels ? tr("Скрыть подписи") : tr("Показать подписи")}
          aria-label={tr("Переключить подписи планет")}
        >
          <Tag size={16} />
        </button>
        <button
          className={`hud-control-btn ${showOrbits ? 'active' : ''}`}
          onClick={toggleOrbits}
          title={showOrbits ? tr("Скрыть орбиты") : tr("Показать орбиты")}
          aria-label={tr("Переключить орбиты")}
        >
          {showOrbits ? <Eye size={16} /> : <EyeOff size={16} />}
        </button>
        <button
          className="hud-control-btn"
          onClick={() => {
            const idx = speeds.indexOf(speedMultiplier);
            setSpeedMultiplier(speeds[(idx + 1) % speeds.length]);
          }}
          title={tr("Скорость вращения")}
          aria-label={tr("Скорость: x{#}", speedMultiplier)}
        >
          <Gauge size={16} />
        </button>
      </div>

      {/* Speed indicator */}
      <div className="hud-speed">
        <Gauge size={12} />
        <span>×{speedMultiplier}</span>
      </div>
    </>
  );
}
