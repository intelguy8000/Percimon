'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui';
import { TrendingUp, Brain, Calendar, AlertTriangle } from 'lucide-react';

export default function PrediccionesPage() {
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

      {/* Coming soon placeholder */}
      <Card>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: 'loop',
            }}
            className="w-20 h-20 bg-[#00CEC9]/10 rounded-full flex items-center justify-center mb-4"
          >
            <Brain size={40} className="text-[#00CEC9]" />
          </motion.div>
          <h3 className="text-xl font-bold text-[#2D3436] mb-2">
            Módulo de Predicciones - En construcción
          </h3>
          <p className="text-[#636E72] max-w-md">
            Estamos entrenando modelos de IA con tus datos históricos.
            Próximamente predicciones precisas para optimizar tu negocio.
          </p>
        </div>
      </Card>
    </div>
  );
}
