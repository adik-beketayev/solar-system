import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import BackButton from './BackButton';

interface PageWrapperProps {
  children: ReactNode;
  accentColor?: string;
  bgColor?: string;
  className?: string;
}

export default function PageWrapper({
  children,
  accentColor = '#6366f1',
  bgColor = '#0a0a0f',
  className = '',
}: PageWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      style={{ minHeight: '100vh', background: bgColor }}
      className={className}
    >
      <BackButton color={accentColor} />
      {children}
    </motion.div>
  );
}
