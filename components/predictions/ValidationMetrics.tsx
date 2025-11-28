'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Activity } from 'lucide-react';

interface ValidationMetricsProps {
  mae: number;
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

interface MetricInfo {
  label: string;
  value: string;
  tooltip: string;
  color: string;
}

export default function ValidationMetrics({ mae, mape, r2 }: ValidationMetricsProps) {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const metrics: MetricInfo[] = [
    {
      label: 'MAE',
      value: formatCurrencyCompact(mae),
      tooltip: 'Error Absoluto Medio: Promedio de las diferencias absolutas entre predicciones y valores reales.',
      color: '#00B894',
    },
    {
      label: 'MAPE',
      value: `${mape}%`,
      tooltip: 'Error Porcentual Absoluto Medio: Indica el error promedio como porcentaje del valor real.',
      color: '#00CEC9',
    },
    {
      label: 'R²',
      value: r2.toString(),
      tooltip: 'Coeficiente de Determinación: Proporción de varianza explicada por el modelo (0-1, mayor es mejor).',
      color: '#74B9FF',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Activity size={20} className="text-[#00CEC9]" />
        <h3 className="text-lg font-bold text-[#2D3436]">
          Métricas de Validación
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="relative group"
            onMouseEnter={() => setActiveTooltip(metric.label)}
            onMouseLeave={() => setActiveTooltip(null)}
          >
            <div
              className="p-4 rounded-xl cursor-help transition-all hover:shadow-md"
              style={{ backgroundColor: `${metric.color}10` }}
            >
              <p className="text-xs font-semibold text-[#636E72] uppercase tracking-wider mb-1">
                {metric.label}
              </p>
              <p
                className="text-2xl font-bold"
                style={{ color: metric.color }}
              >
                {metric.value}
              </p>
            </div>

            {/* Tooltip */}
            {activeTooltip === metric.label && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-[#2D3436] text-white text-xs rounded-lg shadow-lg z-10 w-56"
              >
                {metric.tooltip}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-[#2D3436]"></div>
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
