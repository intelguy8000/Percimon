'use client';

import { motion } from 'framer-motion';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { useEffect, useState } from 'react';

interface KPICardProps {
  label: string;
  value: number;
  previousValue?: number;
  format: 'currency' | 'currencyCompact' | 'number' | 'percentage';
  icon: LucideIcon;
  color: string;
  delay?: number;
}

function formatValue(value: number, format: string): string {
  switch (format) {
    case 'currency':
      return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(value);
    case 'currencyCompact':
      if (value >= 1000000000) {
        return `$${(value / 1000000000).toFixed(1)}B`;
      }
      if (value >= 1000000) {
        return `$${(value / 1000000).toFixed(1)}M`;
      }
      if (value >= 1000) {
        return `$${(value / 1000).toFixed(0)}K`;
      }
      return `$${value.toLocaleString('es-CO')}`;
    case 'number':
      return new Intl.NumberFormat('es-CO').format(value);
    case 'percentage':
      return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
    default:
      return value.toString();
  }
}

export default function KPICard({
  label,
  value,
  previousValue,
  format,
  icon: Icon,
  color,
  delay = 0,
}: KPICardProps) {
  const [displayValue, setDisplayValue] = useState(0);

  // Animate number on mount
  useEffect(() => {
    const duration = 1000;
    const steps = 30;
    const increment = value / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(value, increment * step);
      setDisplayValue(current);

      if (step >= steps) {
        clearInterval(timer);
        setDisplayValue(value);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  const changePercent = previousValue && previousValue !== 0
    ? ((value - previousValue) / previousValue) * 100
    : null;

  const isPositive = changePercent !== null ? changePercent >= 0 : true;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.1 }}
      whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(0,0,0,0.08)' }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 transition-all duration-200"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-[#636E72] mb-1 truncate">{label}</p>
          <p className="text-2xl font-bold text-[#2D3436] truncate">
            {formatValue(displayValue, format)}
          </p>
          {changePercent !== null && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${isPositive ? 'text-[#00B894]' : 'text-[#E17055]'}`}>
              {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              <span>{isPositive ? '+' : ''}{changePercent.toFixed(1)}% vs anterior</span>
            </div>
          )}
        </div>
        <div
          className="p-3 rounded-xl flex-shrink-0 ml-3"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon size={24} style={{ color }} />
        </div>
      </div>
    </motion.div>
  );
}
