'use client';

import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { StoreSelector, DateRangePicker } from '@/components/ui';

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/limon': 'Limón - Asistente AI',
  '/predicciones': 'Predicciones',
  '/pyg': 'Estado de Resultados (P&G)',
  '/configuracion': 'Configuración',
};

const pageDescriptions: Record<string, string> = {
  '/dashboard': 'Resumen general de ventas y métricas',
  '/limon': 'Tu asistente inteligente para análisis de datos',
  '/predicciones': 'Proyecciones y tendencias de ventas',
  '/pyg': 'Análisis de pérdidas y ganancias',
  '/configuracion': 'Ajustes del sistema',
};

export default function Header() {
  const pathname = usePathname();
  const title = pageTitles[pathname] || 'Dashboard';
  const description = pageDescriptions[pathname] || '';

  const showFilters = pathname !== '/configuracion' && pathname !== '/limon';

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border-b border-gray-100 px-6 py-4 lg:px-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Title section */}
        <div className="lg:pl-0 pl-12">
          <motion.h1
            key={title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold text-[#2D3436]"
          >
            {title}
          </motion.h1>
          <motion.p
            key={description}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-sm text-[#636E72] mt-0.5"
          >
            {description}
          </motion.p>
        </div>

        {/* Filters section */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-wrap items-center gap-3"
          >
            <DateRangePicker />
            <StoreSelector />
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
