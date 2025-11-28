'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MonthComparisonChartProps {
  currentData: { day: number; sales: number }[];
  previousData: { day: number; sales: number }[];
  currentTotal: number;
  previousTotal: number;
  diffAmount: number;
  diffPercent: number;
  currentLabel: string;
  previousLabel: string;
  onComparisonTypeChange: (type: 'previous' | 'lastYear') => void;
  comparisonType: 'previous' | 'lastYear';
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
    return (
      <div className="bg-white px-4 py-3 rounded-xl shadow-lg border border-gray-100">
        <p className="text-sm font-medium text-[#2D3436] mb-2">Día {label}</p>
        <div className="space-y-1">
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm">
              <span
                className="inline-block w-3 h-3 rounded-full mr-2"
                style={{ backgroundColor: entry.color }}
              ></span>
              {entry.name}: {formatFullCurrency(entry.value)}
            </p>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export default function MonthComparisonChart({
  currentData,
  previousData,
  currentTotal,
  previousTotal,
  diffAmount,
  diffPercent,
  currentLabel,
  previousLabel,
  onComparisonTypeChange,
  comparisonType,
}: MonthComparisonChartProps) {
  const isPositive = diffPercent >= 0;

  // Merge data for the chart
  const maxDays = Math.max(currentData.length, previousData.length);
  const chartData = [];
  for (let i = 0; i < maxDays; i++) {
    chartData.push({
      day: i + 1,
      current: currentData[i]?.sales || null,
      previous: previousData[i]?.sales || null,
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-full flex flex-col"
    >
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-[#2D3436]">
              Comparativo Mensual
            </h3>
            <p className="text-sm text-[#636E72]">{currentLabel} vs {previousLabel}</p>
          </div>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg self-start ${
            isPositive ? 'bg-[#00B894]/10 text-[#00B894]' : 'bg-[#E17055]/10 text-[#E17055]'
          }`}>
            {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            <span className="text-sm font-bold">
              {isPositive ? '+' : ''}{formatCurrency(diffAmount)} ({isPositive ? '+' : ''}{diffPercent.toFixed(1)}%)
            </span>
          </div>
        </div>

        {/* Toggle buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onComparisonTypeChange('previous')}
            className={`px-4 py-2 text-sm rounded-lg transition-colors ${
              comparisonType === 'previous'
                ? 'bg-[#00B894] text-white'
                : 'bg-gray-100 text-[#636E72] hover:bg-gray-200'
            }`}
          >
            vs Mes Anterior
          </button>
          <button
            onClick={() => onComparisonTypeChange('lastYear')}
            className={`px-4 py-2 text-sm rounded-lg transition-colors ${
              comparisonType === 'lastYear'
                ? 'bg-[#00B894] text-white'
                : 'bg-gray-100 text-[#636E72] hover:bg-gray-200'
            }`}
          >
            vs Mismo Mes 2024
          </button>
        </div>
      </div>

      <div className="flex gap-6 mb-4">
        <div>
          <p className="text-xs text-[#636E72]">{currentLabel}</p>
          <p className="text-lg font-bold text-[#00B894]">{formatCurrency(currentTotal)}</p>
        </div>
        <div>
          <p className="text-xs text-[#636E72]">{previousLabel}</p>
          <p className="text-lg font-bold text-[#B2BEC3]">{formatCurrency(previousTotal)}</p>
        </div>
      </div>

      <div className="flex-1 min-h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#636E72', fontSize: 12 }}
              interval={4}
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
                <span className="text-sm text-[#636E72]">
                  {value === 'current' ? currentLabel : previousLabel}
                </span>
              )}
            />
            <Line
              type="monotone"
              dataKey="previous"
              name="previous"
              stroke="#B2BEC3"
              strokeWidth={2}
              dot={false}
              strokeDasharray="5 5"
              connectNulls
            />
            <Line
              type="monotone"
              dataKey="current"
              name="current"
              stroke="#00B894"
              strokeWidth={3}
              dot={false}
              connectNulls
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
