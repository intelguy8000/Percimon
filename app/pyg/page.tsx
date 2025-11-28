'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

type RowType = 'section' | 'detail' | 'subtotal' | 'total';

interface PYGItem {
  label: string;
  amount?: number;
  percentage?: number;
  type: RowType;
}

export default function PYGPage() {
  // Structured P&G data with sections
  const pygItems: PYGItem[] = [
    // INGRESOS
    { label: 'INGRESOS', type: 'section' },
    { label: 'Ventas Totales', amount: 456780000, percentage: 100, type: 'detail' },

    // COSTO DE VENTAS
    { label: 'COSTO DE VENTAS', type: 'section' },
    { label: 'Costo de Productos', amount: -146169600, percentage: 32, type: 'detail' },

    // UTILIDAD BRUTA
    { label: 'UTILIDAD BRUTA', amount: 310610400, percentage: 68, type: 'subtotal' },

    // GASTOS OPERATIVOS
    { label: 'GASTOS OPERATIVOS', type: 'section' },
    { label: 'Mano de Obra', amount: -100491600, percentage: 22, type: 'detail' },
    { label: 'Arriendo', amount: -36542400, percentage: 8, type: 'detail' },
    { label: 'Servicios', amount: -13703400, percentage: 3, type: 'detail' },
    { label: 'Marketing', amount: -18271200, percentage: 4, type: 'detail' },
    { label: 'Otros', amount: -22839000, percentage: 5, type: 'detail' },

    // UTILIDAD OPERACIONAL
    { label: 'UTILIDAD OPERACIONAL', amount: 118762800, percentage: 26, type: 'subtotal' },

    // IMPUESTOS
    { label: 'IMPUESTOS', type: 'section' },
    { label: 'Impuesto de Renta', amount: -22564932, percentage: 4.9, type: 'detail' },

    // UTILIDAD NETA
    { label: 'UTILIDAD NETA', amount: 96197868, percentage: 21.1, type: 'total' },
  ];

  const formatCurrency = (value: number) => {
    const absValue = Math.abs(value);
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(absValue);
  };

  const renderRow = (item: PYGItem, index: number) => {
    // Section header
    if (item.type === 'section') {
      return (
        <motion.div
          key={`${item.label}-${index}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.03 }}
          className="bg-[#F8F9FA] px-4 py-2.5 border-b border-gray-200"
        >
          <span className="text-xs font-bold text-[#636E72] uppercase tracking-wider">
            {item.label}
          </span>
        </motion.div>
      );
    }

    // Detail row
    if (item.type === 'detail') {
      return (
        <motion.div
          key={`${item.label}-${index}`}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.03 }}
          className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100 hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-3 pl-4">
            {item.amount !== undefined && item.amount > 0 ? (
              <TrendingUp size={14} className="text-[#00B894]" />
            ) : (
              <TrendingDown size={14} className="text-[#E74C3C]" />
            )}
            <span className="text-sm text-[#2D3436]">{item.label}</span>
          </div>
          <div className="flex items-center gap-8">
            <span className="text-sm text-[#636E72] w-16 text-right">
              {item.percentage?.toFixed(1)}%
            </span>
            <span className={`text-sm font-medium min-w-[140px] text-right ${
              item.amount !== undefined && item.amount < 0 ? 'text-[#E74C3C]' : 'text-[#2D3436]'
            }`}>
              {item.amount !== undefined && item.amount < 0 ? '-' : ''}{formatCurrency(item.amount || 0)}
            </span>
          </div>
        </motion.div>
      );
    }

    // Subtotal row
    if (item.type === 'subtotal') {
      return (
        <motion.div
          key={`${item.label}-${index}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.03 }}
          className="flex items-center justify-between px-4 py-4 bg-white border-t-2 border-b border-[#E0E0E0]"
        >
          <div className="flex items-center gap-3">
            <TrendingUp size={16} className="text-[#00B894]" />
            <span className="text-sm font-bold text-[#2D3436]">{item.label}</span>
          </div>
          <div className="flex items-center gap-8">
            <span className="text-sm font-semibold text-[#2D3436] w-16 text-right">
              {item.percentage?.toFixed(1)}%
            </span>
            <span className="text-sm font-bold text-[#2D3436] min-w-[140px] text-right">
              {formatCurrency(item.amount || 0)}
            </span>
          </div>
        </motion.div>
      );
    }

    // Total row (Utilidad Neta)
    if (item.type === 'total') {
      return (
        <motion.div
          key={`${item.label}-${index}`}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.03 }}
          className="flex items-center justify-between px-4 py-5 bg-[#00B894] rounded-b-xl border-t-4 border-[#00A085]"
        >
          <div className="flex items-center gap-3">
            <TrendingUp size={18} className="text-white" />
            <span className="text-base font-bold text-white">{item.label}</span>
          </div>
          <div className="flex items-center gap-8">
            <span className="text-base font-semibold text-white/90 w-16 text-right">
              {item.percentage?.toFixed(1)}%
            </span>
            <span className="text-lg font-bold text-white min-w-[140px] text-right">
              {formatCurrency(item.amount || 0)}
            </span>
          </div>
        </motion.div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Ventas Totales', value: 456780000, icon: DollarSign, color: '#00B894' },
          { label: 'Margen Bruto', value: 68, suffix: '%', icon: TrendingUp, color: '#00CEC9' },
          { label: 'Utilidad Neta', value: 96197868, icon: DollarSign, color: '#00B894' },
        ].map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-[#636E72] mb-1">{item.label}</p>
                  <p className="text-2xl font-bold text-[#2D3436]">
                    {item.suffix ? `${item.value}${item.suffix}` : formatCurrency(item.value)}
                  </p>
                </div>
                <div
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: `${item.color}15` }}
                >
                  <item.icon size={24} style={{ color: item.color }} />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* P&G Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-bold text-[#2D3436]">
            Estado de Resultados
          </h3>
          <p className="text-sm text-[#636E72]">Últimos 30 días</p>
        </div>

        <div className="divide-y-0">
          {pygItems.map((item, index) => renderRow(item, index))}
        </div>
      </motion.div>
    </div>
  );
}
