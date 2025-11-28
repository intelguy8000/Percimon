'use client';

import { motion } from 'framer-motion';
import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Thermometer } from 'lucide-react';

interface TemperatureData {
  week: number;
  weekLabel: string;
  sales: number;
  temperature: number;
}

interface TemperatureChartProps {
  data: TemperatureData[];
  correlation: number;
  insight: string;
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
          <p className="text-sm flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-[#00B894]"></span>
            Ventas: {formatFullCurrency(payload[0]?.value || 0)}
          </p>
          <p className="text-sm flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-[#E17055]"></span>
            Temp: {payload[1]?.value || 0}°C
          </p>
        </div>
      </div>
    );
  }
  return null;
};

export default function TemperatureChart({ data, correlation, insight }: TemperatureChartProps) {
  // Sample data to show every 4th week for cleaner x-axis
  const displayData = data.filter((_, index) => index % 4 === 0 || index === data.length - 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-full"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Thermometer size={20} className="text-[#E17055]" />
            <h3 className="text-lg font-bold text-[#2D3436]">
              Correlación Clima y Ventas
            </h3>
          </div>
          <p className="text-sm text-[#636E72]">Últimas 52 semanas</p>
        </div>
      </div>

      {/* Insight box */}
      <div className="mb-4 px-4 py-3 bg-[#00B894]/10 rounded-xl">
        <p className="text-sm text-[#00B894] font-medium">{insight}</p>
      </div>

      <div className="h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis
              dataKey="weekLabel"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#636E72', fontSize: 10 }}
              interval={7}
              angle={-45}
              textAnchor="end"
              height={50}
            />
            <YAxis
              yAxisId="left"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#636E72', fontSize: 11 }}
              tickFormatter={formatCurrency}
              orientation="left"
            />
            <YAxis
              yAxisId="right"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#E17055', fontSize: 11 }}
              tickFormatter={(value) => `${value}°`}
              orientation="right"
              domain={[20, 30]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              formatter={(value) => (
                <span className="text-xs text-[#636E72]">
                  {value === 'sales' ? 'Ventas' : 'Temperatura'}
                </span>
              )}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="sales"
              name="sales"
              stroke="#00B894"
              strokeWidth={2}
              dot={false}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="temperature"
              name="temperature"
              stroke="#E17055"
              strokeWidth={2}
              dot={false}
              strokeDasharray="5 5"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Legend info */}
      <div className="mt-4 flex items-center justify-center gap-6 text-xs text-[#636E72]">
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-[#00B894]"></div>
          <span>Ventas semanales</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-[#E17055] border-dashed"></div>
          <span>Temperatura °C</span>
        </div>
      </div>
    </motion.div>
  );
}
