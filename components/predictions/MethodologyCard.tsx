'use client';

import { motion } from 'framer-motion';
import { BookOpen, Check, AlertTriangle, Database, Cpu, Calendar } from 'lucide-react';

interface MethodologyCardProps {
  trainingStart: string;
  trainingEnd: string;
  totalWeeks: number;
}

export default function MethodologyCard({
  trainingStart,
  trainingEnd,
  totalWeeks,
}: MethodologyCardProps) {
  const assumptions = [
    'Estacionalidad mensual constante',
    'Tendencia lineal en el tiempo',
    'Impacto festivo proporcional al promedio histórico',
    'Patrones pasados se repiten en el futuro',
  ];

  const limitations = [
    'No considera factores macroeconómicos',
    'No incluye eventos externos (competencia, promociones)',
    'Asume continuidad de operaciones',
    'Precisión decrece a mayor horizonte',
  ];

  const inputVariables = [
    'Ventas semanales históricas',
    'Índices de estacionalidad mensual',
    'Factor de impacto festivo',
    'Tendencia lineal',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-full"
    >
      <div className="flex items-center gap-2 mb-6">
        <BookOpen size={20} className="text-[#A29BFE]" />
        <h3 className="text-lg font-bold text-[#2D3436]">Metodología</h3>
      </div>

      <div className="space-y-5">
        {/* Model */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Cpu size={16} className="text-[#636E72]" />
            <p className="text-sm font-semibold text-[#2D3436]">Modelo Utilizado</p>
          </div>
          <p className="text-sm text-[#636E72] ml-6">
            Holt-Winters Simplificado con Regresión Lineal
          </p>
        </div>

        {/* Input Variables */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Database size={16} className="text-[#636E72]" />
            <p className="text-sm font-semibold text-[#2D3436]">Variables de Entrada</p>
          </div>
          <ul className="space-y-1 ml-6">
            {inputVariables.map((variable, index) => (
              <li key={index} className="text-sm text-[#636E72] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00B894]"></span>
                {variable}
              </li>
            ))}
          </ul>
        </div>

        {/* Training Period */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Calendar size={16} className="text-[#636E72]" />
            <p className="text-sm font-semibold text-[#2D3436]">Período de Entrenamiento</p>
          </div>
          <p className="text-sm text-[#636E72] ml-6">
            {trainingStart} - {trainingEnd} ({totalWeeks} semanas)
          </p>
        </div>

        {/* Assumptions */}
        <div>
          <p className="text-sm font-semibold text-[#2D3436] mb-2">
            Supuestos del Modelo
          </p>
          <ul className="space-y-1.5">
            {assumptions.map((assumption, index) => (
              <li
                key={index}
                className="text-sm text-[#636E72] flex items-start gap-2"
              >
                <Check size={14} className="text-[#00B894] mt-0.5 flex-shrink-0" />
                {assumption}
              </li>
            ))}
          </ul>
        </div>

        {/* Limitations */}
        <div>
          <p className="text-sm font-semibold text-[#2D3436] mb-2">Limitaciones</p>
          <ul className="space-y-1.5">
            {limitations.map((limitation, index) => (
              <li
                key={index}
                className="text-sm text-[#636E72] flex items-start gap-2"
              >
                <AlertTriangle
                  size={14}
                  className="text-[#FDCB6E] mt-0.5 flex-shrink-0"
                />
                {limitation}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
