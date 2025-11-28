'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, DollarSign, Target, ShieldCheck } from 'lucide-react';

interface PredictionKPIsProps {
  nextMonthSales: number;
  weeklyAverage: number;
  trend: 'up' | 'down' | 'stable';
  trendPercent: number;
  confidence: number;
  mape: number;
  r2: number;
}

const formatCurrencyCompact = (value: number): string => {
  if (value >= 1000000000) {
    return `$${(value / 1000000000).toFixed(1)}B`;
  }
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  }
  return `$${(value / 1000).toFixed(0)}K`;
};

export default function PredictionKPIs({
  nextMonthSales,
  weeklyAverage,
  trend,
  trendPercent,
  confidence,
  mape,
  r2,
}: PredictionKPIsProps) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? '#00B894' : trend === 'down' ? '#E17055' : '#636E72';

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Next Month Sales */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 bg-[#00B894]/10 rounded-xl">
            <DollarSign size={24} className="text-[#00B894]" />
          </div>
        </div>
        <p className="text-sm text-[#636E72] mb-1">Ventas Próximo Mes</p>
        <p className="text-3xl font-bold text-[#2D3436] mb-2">
          {formatCurrencyCompact(nextMonthSales)}
        </p>
        <p className="text-sm text-[#636E72]">
          Promedio semanal: {formatCurrencyCompact(weeklyAverage)}
        </p>
      </motion.div>

      {/* Trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
      >
        <div className="flex items-start justify-between mb-4">
          <div
            className="p-3 rounded-xl"
            style={{ backgroundColor: `${trendColor}15` }}
          >
            <TrendIcon size={24} style={{ color: trendColor }} />
          </div>
        </div>
        <p className="text-sm text-[#636E72] mb-1">Tendencia</p>
        <p className="text-3xl font-bold text-[#2D3436] mb-2">
          {trend === 'up' ? 'Crecimiento' : trend === 'down' ? 'Decrecimiento' : 'Estable'}
        </p>
        <div className="flex items-center gap-2">
          <TrendIcon size={16} style={{ color: trendColor }} />
          <p className="text-sm" style={{ color: trendColor }}>
            {trendPercent > 0 ? '+' : ''}{trendPercent}% vs mes anterior
          </p>
        </div>
      </motion.div>

      {/* Model Confidence */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 bg-[#74B9FF]/10 rounded-xl">
            <ShieldCheck size={24} className="text-[#74B9FF]" />
          </div>
        </div>
        <p className="text-sm text-[#636E72] mb-1">Confianza del Modelo</p>
        <p className="text-3xl font-bold text-[#2D3436] mb-2">{confidence}%</p>
        <p className="text-sm text-[#636E72]">
          MAPE: {mape}% | R²: {r2}
        </p>
      </motion.div>
    </div>
  );
}
