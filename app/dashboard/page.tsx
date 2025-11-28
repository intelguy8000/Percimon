'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui';
import { BarChart3, TrendingUp, Users, ShoppingBag } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Welcome message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[#00B894] to-[#00CEC9] rounded-2xl p-8 text-white"
      >
        <h2 className="text-2xl font-bold mb-2">
          Bienvenido al Dashboard Percimon
        </h2>
        <p className="text-white/90 max-w-2xl">
          Tu centro de control para análisis de ventas, métricas de rendimiento y
          predicciones inteligentes para los 22 locales de la cadena.
        </p>
      </motion.div>

      {/* Placeholder KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: ShoppingBag, label: 'Ventas del Mes', value: '$124.5M', color: '#00B894' },
          { icon: Users, label: 'Transacciones', value: '4,832', color: '#00CEC9' },
          { icon: BarChart3, label: 'Ticket Promedio', value: '$25,780', color: '#FDCB6E' },
          { icon: TrendingUp, label: 'Crecimiento', value: '+12.5%', color: '#00B894' },
        ].map((kpi, index) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-[#636E72] mb-1">{kpi.label}</p>
                  <p className="text-2xl font-bold text-[#2D3436]">{kpi.value}</p>
                </div>
                <div
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: `${kpi.color}15` }}
                >
                  <kpi.icon size={24} style={{ color: kpi.color }} />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Construction notice */}
      <Card>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: 'reverse'
            }}
            className="w-20 h-20 bg-[#00B894]/10 rounded-full flex items-center justify-center mb-4"
          >
            <BarChart3 size={40} className="text-[#00B894]" />
          </motion.div>
          <h3 className="text-xl font-bold text-[#2D3436] mb-2">
            Dashboard Percimon - En construcción
          </h3>
          <p className="text-[#636E72] max-w-md">
            Estamos preparando gráficas interactivas, métricas en tiempo real
            y análisis detallado de tus ventas. ¡Muy pronto!
          </p>
        </div>
      </Card>
    </div>
  );
}
