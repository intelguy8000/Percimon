'use client';

import { motion } from 'framer-motion';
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
  fullName: string;
  value: string;
  explanation: string;
  color: string;
}

export default function ValidationMetrics({ mae, mape, r2 }: ValidationMetricsProps) {
  const accuracy = (100 - mape).toFixed(1);
  const explainedVariance = Math.round(r2 * 100);
  const unexplainedVariance = 100 - explainedVariance;

  const metrics: MetricInfo[] = [
    {
      label: 'MAE',
      fullName: 'Error Absoluto Medio',
      value: formatCurrencyCompact(mae),
      explanation: `En promedio, nuestras predicciones se desvían ${formatCurrencyCompact(mae)} de la realidad. Para un negocio con ventas semanales de ~$120M, esto representa un margen de error muy bajo.`,
      color: '#00B894',
    },
    {
      label: 'MAPE',
      fullName: 'Error Porcentual',
      value: `${mape}%`,
      explanation: `Las predicciones tienen una precisión del ${accuracy}%. Un MAPE menor a 5% se considera excelente en retail. Puedes confiar en estos números para planificar inventario y personal.`,
      color: '#00CEC9',
    },
    {
      label: 'R²',
      fullName: 'Coeficiente de Determinación',
      value: r2.toString(),
      explanation: `El modelo explica el ${explainedVariance}% del comportamiento de tus ventas. El ${unexplainedVariance}% restante corresponde a factores impredecibles (clima extremo, eventos inesperados, etc.).`,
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
      <div className="flex items-center gap-2 mb-6">
        <Activity size={20} className="text-[#00CEC9]" />
        <h3 className="text-lg font-bold text-[#2D3436]">
          Métricas de Validación
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.1 }}
            className="p-5 rounded-xl"
            style={{ backgroundColor: `${metric.color}10` }}
          >
            <p className="text-xs font-semibold text-[#636E72] uppercase tracking-wider mb-1">
              {metric.label}
            </p>
            <p
              className="text-3xl font-bold mb-3"
              style={{ color: metric.color }}
            >
              {metric.value}
            </p>
            <p className="text-xs font-medium text-[#2D3436] mb-2">
              {metric.fullName}
            </p>
            <p className="text-xs text-[#636E72] leading-relaxed">
              {metric.explanation}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
