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
  Legend,
} from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface YearComparisonData {
  month: string;
  year2024: number;
  year2025: number;
}

interface YearComparisonChartProps {
  data: YearComparisonData[];
  total2024: number;
  total2025: number;
  growthPercent: number;
}

const formatCurrency = (value: number): string => {
  if (value >= 1000000000) {
    return `$${(value / 1000000000).toFixed(1)}B`;
  }
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(0)}M`;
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
    return (
      <div className="bg-white px-4 py-3 rounded-xl shadow-lg border border-gray-100">
        <p className="text-sm font-medium text-[#2D3436] mb-2">{label}</p>
        <div className="space-y-1">
          <p className="text-sm">
            <span className="inline-block w-3 h-3 rounded-full bg-[#B2BEC3] mr-2"></span>
            2024: {formatFullCurrency(payload[0]?.value || 0)}
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 rounded-full bg-[#00B894] mr-2"></span>
            2025: {formatFullCurrency(payload[1]?.value || 0)}
          </p>
        </div>
      </div>
    );
  }
  return null;
};

export default function YearComparisonChart({
  data,
  total2024,
  total2025,
  growthPercent,
}: YearComparisonChartProps) {
  const isPositive = growthPercent >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-[#2D3436]">
            Comparativo Anual
          </h3>
          <p className="text-sm text-[#636E72]">2024 vs 2025 (acumulado)</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs text-[#636E72]">2024</p>
            <p className="text-sm font-bold text-[#636E72]">{formatCurrency(total2024)}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[#636E72]">2025</p>
            <p className="text-sm font-bold text-[#00B894]">{formatCurrency(total2025)}</p>
          </div>
          <div className={`flex items-center gap-1 px-3 py-1.5 rounded-lg ${
            isPositive ? 'bg-[#00B894]/10 text-[#00B894]' : 'bg-[#E17055]/10 text-[#E17055]'
          }`}>
            {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            <span className="text-sm font-bold">
              {isPositive ? '+' : ''}{growthPercent.toFixed(1)}%
            </span>
          </div>
        </div>
      </div>

      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
            <XAxis
              dataKey="month"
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
            <Legend
              formatter={(value) => (
                <span className="text-sm text-[#636E72]">{value}</span>
              )}
            />
            <Bar
              dataKey="year2024"
              name="2024"
              fill="#B2BEC3"
              radius={[4, 4, 0, 0]}
              maxBarSize={30}
            />
            <Bar
              dataKey="year2025"
              name="2025"
              fill="#00B894"
              radius={[4, 4, 0, 0]}
              maxBarSize={30}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
