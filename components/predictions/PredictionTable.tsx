'use client';

import { motion } from 'framer-motion';
import { CalendarDays } from 'lucide-react';
import { PredictionWeek } from '@/data/mockData';

interface PredictionTableProps {
  data: PredictionWeek[];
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

export default function PredictionTable({ data }: PredictionTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-full"
    >
      <div className="flex items-center gap-2 mb-4">
        <CalendarDays size={20} className="text-[#00CEC9]" />
        <h3 className="text-lg font-bold text-[#2D3436]">
          Predicciones por Semana
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-3 px-2 text-xs font-semibold text-[#636E72] uppercase tracking-wider">
                Semana
              </th>
              <th className="text-left py-3 px-2 text-xs font-semibold text-[#636E72] uppercase tracking-wider">
                Fecha
              </th>
              <th className="text-right py-3 px-2 text-xs font-semibold text-[#636E72] uppercase tracking-wider">
                Ventas Est.
              </th>
              <th className="text-right py-3 px-2 text-xs font-semibold text-[#636E72] uppercase tracking-wider">
                Rango
              </th>
              <th className="text-center py-3 px-2 text-xs font-semibold text-[#636E72] uppercase tracking-wider">
                Festivo
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((week, index) => (
              <motion.tr
                key={week.week}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.03 }}
                className={`border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${
                  week.isHoliday ? 'bg-[#00B894]/5' : ''
                }`}
              >
                <td className="py-3 px-2">
                  <span className="text-sm font-medium text-[#2D3436]">
                    Semana {week.week}
                  </span>
                </td>
                <td className="py-3 px-2">
                  <span className="text-sm text-[#636E72]">
                    {week.dateLabel}
                  </span>
                </td>
                <td className="py-3 px-2 text-right">
                  <span className="text-sm font-semibold text-[#00B894]">
                    {formatCurrencyCompact(week.estimatedSales)}
                  </span>
                </td>
                <td className="py-3 px-2 text-right">
                  <span className="text-xs text-[#636E72]">
                    {formatCurrencyCompact(week.lowerBound)} - {formatCurrencyCompact(week.upperBound)}
                  </span>
                </td>
                <td className="py-3 px-2 text-center">
                  {week.isHoliday ? (
                    <span className="inline-flex items-center gap-1 text-xs">
                      <span>🎄</span>
                      <span className="text-[#00B894] font-medium">Sí</span>
                    </span>
                  ) : (
                    <span className="text-[#636E72] text-xs">-</span>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
