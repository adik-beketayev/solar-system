import { tr } from '../i18n';
import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#0a0a0f',
      zIndex: 9999,
      gap: '2rem',
    }}>
      <motion.div
        style={{
          width: 60,
          height: 60,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #FFB300 0%, #E65100 70%, transparent 100%)',
          boxShadow: '0 0 40px rgba(255, 179, 0, 0.5), 0 0 80px rgba(255, 179, 0, 0.2)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          boxShadow: [
            '0 0 40px rgba(255, 179, 0, 0.5), 0 0 80px rgba(255, 179, 0, 0.2)',
            '0 0 60px rgba(255, 179, 0, 0.7), 0 0 120px rgba(255, 179, 0, 0.3)',
            '0 0 40px rgba(255, 179, 0, 0.5), 0 0 80px rgba(255, 179, 0, 0.2)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{ textAlign: 'center' }}
      >
        <h2 style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 700,
          fontSize: '1.25rem',
          color: '#e8e8f0',
          letterSpacing: '0.1em',
          marginBottom: '0.5rem',
        }}>
          SOLAR SYSTEM
        </h2>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.875rem',
          color: '#8888a8',
        }}>{tr("Загрузка проекта...")}</p>
      </motion.div>
      <motion.div
        style={{
          width: 200,
          height: 2,
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 1,
          overflow: 'hidden',
        }}
      >
        <motion.div
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
            borderRadius: 1,
          }}
          animate={{ width: ['0%', '100%'] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </div>
  );
}
