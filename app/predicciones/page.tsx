'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui';
import { TrendingUp, Brain, Calendar, AlertTriangle } from 'lucide-react';
import { useFilters } from '@/contexts/FilterContext';
import { getPredictionData } from '@/data/mockData';
import {
  PredictionKPIs,
  ForecastChart,
  PredictionTable,
  MethodologyCard,
  ValidationMetrics,
} from '@/components/predictions';

export default function PrediccionesPage() {
  const { selectedStore } = useFilters();

  const predictionData = useMemo(() => {
    return getPredictionData(selectedStore);
  }, [selectedStore]);

  return (
    <div className="space-y-6">
      {/* Header card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[#00CEC9] to-[#00B894] rounded-2xl p-8 text-white"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/20 rounded-xl">
            <Brain size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">
              Predicciones con IA
            </h2>
            <p className="text-white/90 max-w-2xl">
              Modelos de machine learning entrenados con tus datos históricos
              para predecir ventas, demanda de productos e identificar tendencias.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Feature cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            icon: TrendingUp,
            title: 'Proyección de Ventas',
            description: 'Predicción de ingresos para los próximos 30, 60 y 90 días por tienda.',
            color: '#00B894',
          },
          {
            icon: Calendar,
            title: 'Demanda por Día',
            description: 'Anticipa días de alta demanda y optimiza tu inventario y personal.',
            color: '#00CEC9',
          },
          {
            icon: AlertTriangle,
            title: 'Alertas Predictivas',
            description: 'Detección temprana de anomalías y caídas inusuales en ventas.',
            color: '#FDCB6E',
          },
        ].map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover className="h-full">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${feature.color}15` }}
              >
                <feature.icon size={24} style={{ color: feature.color }} />
              </div>
              <h3 className="text-lg font-bold text-[#2D3436] mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-[#636E72]">
                {feature.description}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Model Section Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-3 mb-2 mt-4">
          <div className="p-2 bg-[#00B894]/10 rounded-xl">
            <Brain size={24} className="text-[#00B894]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#2D3436]">
              Modelo Predictivo de Ventas
            </h2>
            <p className="text-sm text-[#636E72]">
              Pronóstico de ventas para las próximas 12 semanas basado en análisis de{' '}
              {predictionData.modelInfo.totalWeeks} semanas de datos históricos con estacionalidad y tendencia.
            </p>
          </div>
        </div>
      </motion.div>

      {/* KPIs */}
      <PredictionKPIs
        nextMonthSales={predictionData.kpis.nextMonthSales}
        weeklyAverage={predictionData.kpis.weeklyAverage}
        trend={predictionData.kpis.trend}
        trendPercent={predictionData.kpis.trendPercent}
        confidence={predictionData.kpis.confidence}
        mape={predictionData.kpis.mape}
        r2={predictionData.kpis.r2}
      />

      {/* Forecast Chart */}
      <ForecastChart
        historicalData={predictionData.historicalData}
        predictionData={predictionData.predictionData}
      />

      {/* Table and Methodology */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PredictionTable data={predictionData.predictionData} />
        <MethodologyCard
          trainingStart={predictionData.modelInfo.trainingStart}
          trainingEnd={predictionData.modelInfo.trainingEnd}
          totalWeeks={predictionData.modelInfo.totalWeeks}
        />
      </div>

      {/* Validation Metrics */}
      <ValidationMetrics
        mae={predictionData.validation.mae}
        mape={predictionData.validation.mape}
        r2={predictionData.validation.r2}
      />
    </div>
  );
}
