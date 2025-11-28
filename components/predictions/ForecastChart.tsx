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
  historicalArea?: number;
  backtestPrediction?: number;
  futurePrediction?: number;
  upperBound?: number;
  lowerBound?: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0]?.payload;

    return (
      <div className="bg-white px-4 py-3 rounded-xl shadow-lg border border-gray-100">
        <p className="text-sm font-medium text-[#2D3436] mb-2">{label}</p>

        {data?.historicalSales && (
          <p className="text-sm flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-[#00B894]"></span>
            Ventas Reales: {formatFullCurrency(data.historicalSales)}
          </p>
        )}

        {data?.backtestPrediction && !data?.futurePrediction && (
          <p className="text-sm flex items-center gap-2 mt-1">
            <span className="inline-block w-3 h-3 rounded-full bg-[#74B9FF]"></span>
            Predicción Modelo: {formatFullCurrency(data.backtestPrediction)}
          </p>
        )}

        {data?.futurePrediction && !data?.historicalSales && (
          <>
            <p className="text-sm flex items-center gap-2">
              <span className="inline-block w-3 h-3 rounded-full bg-[#00B894]"></span>
              Predicción: {formatFullCurrency(data.futurePrediction)}
            </p>
            {data?.lowerBound && data?.upperBound && (
              <p className="text-xs text-[#636E72] mt-1">
                Rango: {formatFullCurrency(data.lowerBound)} - {formatFullCurrency(data.upperBound)}
              </p>
            )}
          </>
        )}
      </div>
    );
  }
  return null;
};

export default function ForecastChart({ historicalData, predictionData }: ForecastChartProps) {
  // Get the last historical value for continuity
  const lastHistorical = historicalData[historicalData.length - 1];

  // Build chart data with proper continuity
  const chartData: ChartDataPoint[] = [
    // Historical data with backtesting and area shading
    ...historicalData.slice(0, -1).map((h) => ({
      dateLabel: h.dateLabel,
      historicalSales: h.sales,
      historicalArea: h.sales, // For shading under historical line
      backtestPrediction: h.backtestPrediction,
      futurePrediction: undefined,
      upperBound: undefined,
      lowerBound: undefined,
    })),
    // Last historical point - TRANSITION POINT
    // This point has BOTH historicalSales AND futurePrediction to close the gap
    {
      dateLabel: lastHistorical.dateLabel,
      historicalSales: lastHistorical.sales,
      historicalArea: lastHistorical.sales,
      backtestPrediction: lastHistorical.backtestPrediction,
      futurePrediction: lastHistorical.sales, // Start prediction here (same value)
      upperBound: undefined,
      lowerBound: undefined,
    },
    // Future predictions
    ...predictionData.map((p) => ({
      dateLabel: p.dateLabel,
      historicalSales: undefined,
      historicalArea: undefined,
      backtestPrediction: undefined,
      futurePrediction: p.estimatedSales,
      upperBound: p.upperBound,
      lowerBound: p.lowerBound,
    })),
  ];

  // Find the label where prediction starts (last historical point)
  const transitionLabel = lastHistorical?.dateLabel || '';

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
            Últimos 6 meses con backtesting + próximas 12 semanas de proyección
          </p>
        </div>
      </div>

      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
            <defs>
              {/* Gradient for future confidence band */}
              <linearGradient id="confidenceBand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00B894" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#00B894" stopOpacity={0.05} />
              </linearGradient>
              {/* Gradient for historical area (very subtle) */}
              <linearGradient id="historicalArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00B894" stopOpacity={0.12} />
                <stop offset="95%" stopColor="#00B894" stopOpacity={0.03} />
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
              x={transitionLabel}
              stroke="#636E72"
              strokeDasharray="5 5"
              label={{
                value: 'Inicio Predicción',
                position: 'top',
                fill: '#636E72',
                fontSize: 11,
              }}
            />

            {/* Historical area shading (subtle green under historical line) */}
            <Area
              type="monotone"
              dataKey="historicalArea"
              stroke="none"
              fill="url(#historicalArea)"
              fillOpacity={1}
            />

            {/* Confidence band for future predictions */}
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

            {/* Backtesting prediction line (historical zone) */}
            <Line
              type="monotone"
              dataKey="backtestPrediction"
              name="Predicción Modelo"
              stroke="#74B9FF"
              strokeWidth={2}
              strokeDasharray="6 3"
              dot={false}
              connectNulls={false}
            />

            {/* Historical sales line (solid green) */}
            <Line
              type="monotone"
              dataKey="historicalSales"
              name="Ventas Reales"
              stroke="#00B894"
              strokeWidth={2.5}
              dot={false}
              connectNulls={false}
            />

            {/* Future prediction line (dashed green) - connects at transition point */}
            <Line
              type="monotone"
              dataKey="futurePrediction"
              name="Predicción Futura"
              stroke="#00B894"
              strokeWidth={2.5}
              strokeDasharray="8 4"
              dot={false}
              connectNulls={true}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Custom Legend */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#636E72]">
        <div className="flex items-center gap-2">
          <div className="w-6 h-3 bg-[#00B894]/10 rounded border-t-2 border-[#00B894]"></div>
          <span>Ventas Reales (Histórico)</span>
        </div>
        <div className="flex items-center gap-2">
          <svg width="24" height="2" className="overflow-visible">
            <line x1="0" y1="1" x2="24" y2="1" stroke="#74B9FF" strokeWidth="2" strokeDasharray="6 3" />
          </svg>
          <span>Predicción Modelo (Backtesting)</span>
        </div>
        <div className="flex items-center gap-2">
          <svg width="24" height="2" className="overflow-visible">
            <line x1="0" y1="1" x2="24" y2="1" stroke="#00B894" strokeWidth="2" strokeDasharray="8 4" />
          </svg>
          <span>Predicción Futura</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-3 bg-[#00B894]/20 rounded"></div>
          <span>Banda de Confianza (±10%)</span>
        </div>
      </div>
    </motion.div>
  );
}
