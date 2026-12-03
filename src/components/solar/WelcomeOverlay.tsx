import { tr } from '../../i18n';
import { motion } from 'framer-motion';
import { Orbit, Mouse, ZoomIn } from 'lucide-react';

interface WelcomeOverlayProps {
  onDismiss: () => void;
}

export default function WelcomeOverlay({ onDismiss }: WelcomeOverlayProps) {
  return (
    <motion.div
      className="welcome-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <h1 className="welcome-title">{tr("SOLAR SYSTEM")}</h1>
        <p style={{ fontSize: 'clamp(1rem, 2.5vw, 1.5rem)', fontWeight: 300, color: '#6366f1', letterSpacing: '0.15em', marginBottom: '0.25rem' }}>{tr("8 IT PROJECTS")}</p>
        <p className="welcome-subtitle">{tr("Исследуйте восемь миров веб-разработки")}</p>
      </motion.div>

      <motion.div
        className="welcome-hint"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <div className="welcome-hint-item">
          <Mouse size={14} />
          <span>{tr("Перетаскивайте для вращения камеры")}</span>
        </div>
        <div className="welcome-hint-item">
          <ZoomIn size={14} />
          <span>{tr("Колесо мыши для приближения")}</span>
        </div>
        <div className="welcome-hint-item">
          <Orbit size={14} />
          <span>{tr("Нажмите на планету или выберите из панели")}</span>
        </div>
      </motion.div>

      <motion.button
        className="welcome-enter-btn"
        onClick={onDismiss}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >{tr("Начать исследование")}</motion.button>
    </motion.div>
  );
}
