'use client';

import { motion } from 'framer-motion';
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from 'recharts';
import { Brain } from 'lucide-react';
import { HistoricalWeek, PredictionWeek } from '@/data/mockData';

interface ForecastChartProps {
  historicalData: HistoricalWeek[];
  predictionData: PredictionWeek[];
}

const formatCurrencyCompact = (value: number): string => {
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

interface ChartDataPoint {
  dateLabel: string;
  historicalSales?: number;
  predictedSales?: number;
  upperBound?: number;
  lowerBound?: number;
  isPrediction: boolean;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0]?.payload;
    const isPrediction = data?.isPrediction;

    return (
      <div className="bg-white px-4 py-3 rounded-xl shadow-lg border border-gray-100">
        <p className="text-sm font-medium text-[#2D3436] mb-2">{label}</p>
        {!isPrediction && data?.historicalSales && (
          <p className="text-sm flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-[#00B894]"></span>
            Ventas: {formatFullCurrency(data.historicalSales)}
          </p>
        )}
        {isPrediction && data?.predictedSales && (
          <>
            <p className="text-sm flex items-center gap-2">
              <span className="inline-block w-3 h-0.5 bg-[#00B894] border-dashed"></span>
              Predicción: {formatFullCurrency(data.predictedSales)}
            </p>
            <p className="text-xs text-[#636E72] mt-1">
              Rango: {formatFullCurrency(data.lowerBound)} - {formatFullCurrency(data.upperBound)}
            </p>
          </>
        )}
      </div>
    );
  }
  return null;
};

export default function ForecastChart({ historicalData, predictionData }: ForecastChartProps) {
  // Combine historical and prediction data
  const chartData: ChartDataPoint[] = [
    ...historicalData.map((h) => ({
      dateLabel: h.dateLabel,
      historicalSales: h.sales,
      predictedSales: undefined,
      upperBound: undefined,
      lowerBound: undefined,
      isPrediction: false,
    })),
    // Add transition point (last historical + first prediction)
    {
      dateLabel: predictionData[0]?.dateLabel || '',
      historicalSales: undefined,
      predictedSales: predictionData[0]?.estimatedSales,
      upperBound: predictionData[0]?.upperBound,
      lowerBound: predictionData[0]?.lowerBound,
      isPrediction: true,
    },
    ...predictionData.slice(1).map((p) => ({
      dateLabel: p.dateLabel,
      historicalSales: undefined,
      predictedSales: p.estimatedSales,
      upperBound: p.upperBound,
      lowerBound: p.lowerBound,
      isPrediction: true,
    })),
  ];

  // Find index where prediction starts
  const predictionStartIndex = historicalData.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
    >
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Brain size={20} className="text-[#00B894]" />
            <h3 className="text-lg font-bold text-[#2D3436]">
              Histórico y Pronóstico de Ventas
            </h3>
          </div>
          <p className="text-sm text-[#636E72]">
            Últimos 6 meses + próximas 12 semanas de proyección
          </p>
        </div>
      </div>

      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
            <defs>
              <linearGradient id="confidenceBand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00B894" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#00B894" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis
              dataKey="dateLabel"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#636E72', fontSize: 10 }}
              interval={3}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#636E72', fontSize: 11 }}
              tickFormatter={formatCurrencyCompact}
            />
            <Tooltip content={<CustomTooltip />} />

            {/* Reference line for prediction start */}
            <ReferenceLine
              x={chartData[predictionStartIndex]?.dateLabel}
              stroke="#636E72"
              strokeDasharray="5 5"
              label={{
                value: 'Inicio Predicción',
                position: 'top',
                fill: '#636E72',
                fontSize: 11,
              }}
            />

            {/* Confidence band (area) */}
            <Area
              type="monotone"
              dataKey="upperBound"
              stroke="none"
              fill="url(#confidenceBand)"
              fillOpacity={1}
            />
            <Area
              type="monotone"
              dataKey="lowerBound"
              stroke="none"
              fill="#ffffff"
              fillOpacity={1}
            />

            {/* Historical sales line */}
            <Line
              type="monotone"
              dataKey="historicalSales"
              name="Ventas Reales"
              stroke="#00B894"
              strokeWidth={2.5}
              dot={false}
              connectNulls={false}
            />

            {/* Prediction line */}
            <Line
              type="monotone"
              dataKey="predictedSales"
              name="Predicción"
              stroke="#00B894"
              strokeWidth={2.5}
              strokeDasharray="8 4"
              dot={false}
              connectNulls={true}
            />

            <Legend
              formatter={(value) => (
                <span className="text-xs text-[#636E72]">{value}</span>
              )}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Legend info */}
      <div className="mt-4 flex items-center justify-center gap-6 text-xs text-[#636E72]">
        <div className="flex items-center gap-2">
          <div className="w-6 h-0.5 bg-[#00B894]"></div>
          <span>Ventas Reales</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-0.5 bg-[#00B894] border-dashed" style={{ borderTop: '2px dashed #00B894', height: 0 }}></div>
          <span>Predicción</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-3 bg-[#00B894]/20 rounded"></div>
          <span>Banda de Confianza (±10%)</span>
        </div>
      </div>
    </motion.div>
  );
}
