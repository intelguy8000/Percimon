'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hover ? { y: -4, boxShadow: '0 12px 24px rgba(0,0,0,0.08)' } : undefined}
      className={`
        bg-white rounded-2xl border border-gray-100
        shadow-sm p-6 transition-all duration-200
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
