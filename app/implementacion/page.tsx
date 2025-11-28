'use client';

import { motion } from 'framer-motion';
import {
  Rocket,
  ArrowRight,
  CheckCircle2,
  Calendar,
  FileText,
} from 'lucide-react';

// Implementation phases data
const implementationPhases = [
  {
    id: 'piloto',
    icon: '📋',
    title: 'PILOTO',
    weeks: 'Sem 1-4',
    color: '#74B9FF',
    items: [
      'Integración con sistema POS actual',
      'Dashboard MVP con KPIs principales',
      'Implementación en 1-2 tiendas piloto (El Tesoro + Laureles)',
      'Validación y ajuste de datos',
    ],
    objective: 'Validar extracción de datos y métricas base',
  },
  {
    id: 'experimentacion',
    icon: '🧪',
    title: 'EXPERIMENTACIÓN',
    weeks: 'Sem 5-8',
    color: '#A29BFE',
    items: [
      'Entrenamiento de modelo predictivo con datos reales',
      'Limón básico con preguntas frecuentes',
      'Integración P&G con contabilidad',
      'Conexión API clima para correlaciones',
    ],
    objective: 'Probar funcionalidades avanzadas',
  },
  {
    id: 'refinamiento',
    icon: '🔧',
    title: 'REFINAMIENTO',
    weeks: 'Sem 9-12',
    color: '#FDCB6E',
    items: [
      'Activación de sub-agentes especializados (🍊🍇🍓🥝)',
      'Versión móvil responsive',
      'Sistema de alertas automáticas',
      'Capacitación al equipo directivo',
    ],
    objective: 'Optimizar basado en feedback real',
  },
  {
    id: 'produccion',
    icon: '🎯',
    title: 'PRODUCCIÓN',
    weeks: 'Sem 13-16',
    color: '#00B894',
    items: [
      'Rollout a las 22 tiendas de Percimon',
      'Reportes automáticos semanales',
      'KPIs personalizados por rol',
      'Go-live y soporte continuo',
    ],
    objective: 'Sistema 100% operativo en toda la cadena',
  },
];

const whyThisApproach = [
  {
    icon: '🎯',
    title: 'Empezamos pequeño',
    description: 'Piloto con 1-2 tiendas para validar antes de escalar',
  },
  {
    icon: '📊',
    title: 'Medimos todo',
    description: 'Cada fase tiene métricas claras de éxito',
  },
  {
    icon: '🔄',
    title: 'Iteramos rápido',
    description: 'Ajustamos basado en feedback real del equipo',
  },
];

export default function ImplementacionPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[#00B894] to-[#00CEC9] rounded-2xl p-8 text-white"
      >
        <div className="flex items-center gap-3 mb-2">
          <Rocket size={32} />
          <h1 className="text-2xl font-bold">Modelo de Implementación</h1>
        </div>
        <p className="text-white/90 max-w-2xl">
          Plan propuesto para llevar Percimon Analytics a producción
        </p>
      </motion.div>

      {/* Loopera Branding Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-white rounded-2xl border border-[#E0E0E0] shadow-sm p-8 text-center"
      >
        <p className="text-sm text-[#636E72] mb-2">Propuesta presentada por</p>
        <a
          href="https://www.loopera.co/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block"
        >
          <h2 className="text-3xl font-bold text-[#00B894] hover:text-[#00A085] transition-colors mb-2">
            Loopera
          </h2>
        </a>
        <p className="text-sm text-[#636E72] italic mb-3">
          &ldquo;Transformamos datos en decisiones inteligentes&rdquo;
        </p>
        <a
          href="https://www.loopera.co/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-[#00B894] hover:underline"
        >
          www.loopera.co
        </a>
      </motion.div>

      {/* Timeline Visual */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2">
          {implementationPhases.map((phase, index) => (
            <div key={phase.id} className="flex items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex flex-col items-center"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-2"
                  style={{ backgroundColor: `${phase.color}20` }}
                >
                  {phase.icon}
                </div>
                <p className="text-sm font-bold text-[#2D3436]">{phase.title}</p>
                <p className="text-xs text-[#636E72]">{phase.weeks}</p>
              </motion.div>
              {index < implementationPhases.length - 1 && (
                <ArrowRight size={24} className="text-gray-300 mx-4 hidden md:block" />
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Phase Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {implementationPhases.map((phase, index) => (
          <motion.div
            key={phase.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
          >
            <div
              className="px-6 py-4 flex items-center gap-3"
              style={{ backgroundColor: `${phase.color}15` }}
            >
              <span className="text-2xl">{phase.icon}</span>
              <div>
                <h3 className="font-bold text-[#2D3436]">{phase.title}</h3>
                <p className="text-xs text-[#636E72]">{phase.weeks}</p>
              </div>
            </div>
            <div className="p-6">
              <ul className="space-y-3 mb-4">
                {phase.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 flex-shrink-0"
                      style={{ color: phase.color }}
                    />
                    <span className="text-sm text-[#2D3436]">{item}</span>
                  </li>
                ))}
              </ul>
              <div
                className="px-4 py-3 rounded-xl text-sm"
                style={{ backgroundColor: `${phase.color}10`, color: phase.color }}
              >
                <span className="font-medium">Objetivo:</span> {phase.objective}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Why This Approach */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h3 className="text-lg font-bold text-[#2D3436] mb-4">¿Por qué este enfoque?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {whyThisApproach.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
            >
              <span className="text-3xl mb-3 block">{item.icon}</span>
              <h4 className="font-bold text-[#2D3436] mb-1">{item.title}</h4>
              <p className="text-sm text-[#636E72]">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Next Steps CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-[#00B894]/10 rounded-2xl border border-[#00B894]/20 p-6"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-[#2D3436] mb-3">¿Listos para comenzar?</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-[#2D3436]">
                <Calendar size={16} className="text-[#00B894]" />
                <span><strong>Paso 1:</strong> Reunión de diagnóstico técnico (esta semana)</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#2D3436]">
                <FileText size={16} className="text-[#00B894]" />
                <span><strong>Paso 2:</strong> Propuesta detallada con alcance y costos</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#2D3436]">
                <Rocket size={16} className="text-[#00B894]" />
                <span><strong>Paso 3:</strong> Kick-off del piloto</span>
              </div>
            </div>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-[#00B894] text-white rounded-xl font-medium hover:bg-[#00A085] transition-colors">
            Agendar Reunión
            <ArrowRight size={18} />
          </button>
        </div>
      </motion.div>

      {/* Footer */}
      <div className="text-center py-4">
        <p className="text-sm text-[#636E72] mb-1">
          Enfoque iterativo: medimos, aprendemos, mejoramos
        </p>
        <p className="text-xs text-[#B2BEC3]">
          Powered by <span className="text-[#00B894] font-medium">Loopera</span>
        </p>
      </div>
    </div>
  );
}
