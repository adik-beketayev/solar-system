import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import ErrorBoundary from './components/ErrorBoundary';
import LanguageSwitcher from './components/LanguageSwitcher';

const SolarSystemPage = lazy(() => import('./pages/SolarSystemPage'));
const MercuryPage = lazy(() => import('./pages/MercuryPage'));
const VenusPage = lazy(() => import('./pages/VenusPage'));
const EarthPage = lazy(() => import('./pages/EarthPage'));
const MarsPage = lazy(() => import('./pages/MarsPage'));
const JupiterPage = lazy(() => import('./pages/JupiterPage'));
const SaturnPage = lazy(() => import('./pages/SaturnPage'));
const UranusPage = lazy(() => import('./pages/UranusPage'));
const NeptunePage = lazy(() => import('./pages/NeptunePage'));

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageSwitcher />
      <AnimatePresence mode="wait">
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route path="/" element={<SolarSystemPage />} />
            <Route path="/mercury/*" element={<MercuryPage />} />
            <Route path="/venus/*" element={<VenusPage />} />
            <Route path="/earth/*" element={<EarthPage />} />
            <Route path="/mars/*" element={<MarsPage />} />
            <Route path="/jupiter/*" element={<JupiterPage />} />
            <Route path="/saturn/*" element={<SaturnPage />} />
            <Route path="/uranus/*" element={<UranusPage />} />
            <Route path="/neptune/*" element={<NeptunePage />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
    </ErrorBoundary>
  );
}
