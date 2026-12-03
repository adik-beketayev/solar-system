import { tr } from '../i18n';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Orbit } from 'lucide-react';

interface BackButtonProps {
  color?: string;
}

export default function BackButton({ color = '#6366f1' }: BackButtonProps) {
  const navigate = useNavigate();

  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      onClick={() => navigate('/')}
      aria-label={tr("Вернуться к Солнечной системе")}
      style={{
        position: 'fixed',
        top: '1.25rem',
        left: '1.25rem',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.6rem 1.2rem',
        background: 'rgba(10, 10, 15, 0.8)',
        backdropFilter: 'blur(12px)',
        border: `1px solid ${color}33`,
        borderRadius: '12px',
        color: '#e8e8f0',
        fontSize: '0.875rem',
        fontWeight: 500,
        cursor: 'pointer',
        transition: 'all 0.25s ease',
      }}
      whileHover={{
        scale: 1.05,
        borderColor: `${color}66`,
        boxShadow: `0 0 20px ${color}22`,
      }}
      whileTap={{ scale: 0.95 }}
    >
      <ArrowLeft size={16} />
      <Orbit size={14} />
      <span>{tr("К Солнечной системе")}</span>
    </motion.button>
  );
}
