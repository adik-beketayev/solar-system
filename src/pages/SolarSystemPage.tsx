import { useCallback, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Planet, OrbitLine, Starfield } from '../components/solar/SolarObjects';
import CameraController from '../components/solar/CameraController';
import HUDPanel from '../components/solar/HUDPanel';
import WelcomeOverlay from '../components/solar/WelcomeOverlay';
import { PLANETS } from '../data/planets';
import { useSolarSystemStore } from '../store';
import './SolarSystemPage.css';

export default function SolarSystemPage() {
  const navigate = useNavigate();
  const [showWelcome, setShowWelcome] = useState(true);
  const [transitioning, setTransitioning] = useState<string | null>(null);
  const { setSelectedPlanet } = useSolarSystemStore();

  const handlePlanetSelect = useCallback((planetId: string) => {
    const planet = PLANETS.find(p => p.id === planetId);
    if (!planet || transitioning) return;
    
    setSelectedPlanet(planetId);
    setTransitioning(planetId);
    
    // Cinematic transition delay then navigate
    setTimeout(() => {
      navigate(planet.route);
      setTransitioning(null);
      setSelectedPlanet(null);
    }, 1200);
  }, [navigate, transitioning, setSelectedPlanet]);

  const handleDirectNavigate = useCallback((route: string) => {
    const planet = PLANETS.find(p => p.route === route);
    if (planet) {
      setTransitioning(planet.id);
      setTimeout(() => {
        navigate(route);
        setTransitioning(null);
      }, 600);
    }
  }, [navigate]);

  return (
    <div className="solar-page">
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [25, 18, 30], fov: 50, near: 0.1, far: 500 }}
        dpr={[1, Math.min(window.devicePixelRatio, 2)]}
        gl={{ antialias: true, alpha: false }}
        style={{ background: '#000005' }}
      >
        <color attach="background" args={['#000005']} />
        <fog attach="fog" args={['#000005', 60, 200]} />
        
        <CameraController />
        <Starfield />
        <Sun />
        
        {PLANETS.map(planet => (
          <group key={planet.id}>
            <OrbitLine radius={planet.orbitRadius} />
            <Planet data={planet} onSelect={handlePlanetSelect} />
          </group>
        ))}
      </Canvas>

      {/* Welcome Overlay */}
      <AnimatePresence>
        {showWelcome && (
          <WelcomeOverlay onDismiss={() => setShowWelcome(false)} />
        )}
      </AnimatePresence>

      {/* HUD Panel */}
      <HUDPanel
        onNavigate={handleDirectNavigate}
        onPlanetSelect={handlePlanetSelect}
      />

      {/* Transition Overlay */}
      <AnimatePresence>
        {transitioning && (
          <motion.div
            className="transition-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="transition-planet-name"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              {(() => {
                const p = PLANETS.find(pl => pl.id === transitioning);
                return p ? (
                  <>
                    <span className="transition-planet-label" style={{ color: p.color }}>
                      {p.nameRu}
                    </span>
                    <span className="transition-project-label">{p.projectNameRu}</span>
                  </>
                ) : null;
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
