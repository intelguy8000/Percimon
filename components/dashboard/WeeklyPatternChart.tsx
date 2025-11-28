'use client';

import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Star } from 'lucide-react';

interface WeeklyPatternData {
  day: string;
  sales: number;
  isHighest: boolean;
}

interface WeeklyPatternChartProps {
  data: WeeklyPatternData[];
  bestDay: string;
  worstDay: string;
}

const formatCurrency = (value: number): string => {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  }
  return `$${(value / 1000).toFixed(0)}K`;
};

const formatFullCurrency = (value: number): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(value);
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const isHighest = payload[0]?.payload?.isHighest;
    return (
      <div className="bg-white px-4 py-3 rounded-xl shadow-lg border border-gray-100">
        <p className="text-sm font-medium text-[#2D3436] mb-1">
          {label}
          {isHighest && <Star size={12} className="inline ml-1 text-[#FDCB6E]" />}
        </p>
        <p className="text-lg font-bold text-[#00B894]">
          {formatFullCurrency(payload[0].value)}
        </p>
        <p className="text-xs text-[#636E72] mt-1">Promedio diario</p>
      </div>
    );
  }
  return null;
};

export default function WeeklyPatternChart({
  data,
  bestDay,
  worstDay,
}: WeeklyPatternChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-[#2D3436]">
            Patrón Semanal
          </h3>
          <p className="text-sm text-[#636E72]">Promedio de ventas por día</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#FDCB6E]/10 rounded-lg">
          <Star size={16} className="text-[#FDCB6E]" />
          <span className="text-sm font-medium text-[#2D3436]">
            Mejor día: <span className="font-bold text-[#00B894]">{bestDay}</span>
          </span>
        </div>
      </div>

      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#636E72', fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#636E72', fontSize: 12 }}
              tickFormatter={formatCurrency}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="sales" radius={[6, 6, 0, 0]} maxBarSize={50}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.isHighest ? '#00B894' : '#00CEC9'}
                  fillOpacity={entry.isHighest ? 1 : 0.6}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#00B894]"></div>
          <span className="text-[#636E72]">Mejor día</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#00CEC9] opacity-60"></div>
          <span className="text-[#636E72]">Otros días</span>
        </div>
      </div>
    </motion.div>
  );
}
