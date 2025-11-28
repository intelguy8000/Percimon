'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui';
import { DollarSign, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function PYGPage() {
  // Placeholder P&G data
  const pygItems = [
    { label: 'Ventas Totales', amount: 456780000, percentage: 100, type: 'income' },
    { label: 'Costo de Ventas', amount: -146169600, percentage: 32, type: 'expense' },
    { label: 'Utilidad Bruta', amount: 310610400, percentage: 68, type: 'subtotal' },
    { label: 'Mano de Obra', amount: -100491600, percentage: 22, type: 'expense' },
    { label: 'Arriendo', amount: -36542400, percentage: 8, type: 'expense' },
    { label: 'Servicios', amount: -13703400, percentage: 3, type: 'expense' },
    { label: 'Marketing', amount: -18271200, percentage: 4, type: 'expense' },
    { label: 'Otros', amount: -22839000, percentage: 5, type: 'expense' },
    { label: 'Utilidad Operacional', amount: 118762800, percentage: 26, type: 'subtotal' },
    { label: 'Impuestos', amount: -22564932, percentage: 4.9, type: 'expense' },
    { label: 'Utilidad Neta', amount: 96197868, percentage: 21.1, type: 'total' },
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
      <Card>
        <h3 className="text-lg font-bold text-[#2D3436] mb-6">
          Estado de Resultados - Últimos 30 días
        </h3>
        <div className="space-y-2">
          {pygItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`
                flex items-center justify-between p-4 rounded-xl
                ${item.type === 'total'
                  ? 'bg-[#00B894] text-white'
                  : item.type === 'subtotal'
                  ? 'bg-[#F8FFFE] border border-[#00B894]/30'
                  : 'bg-gray-50'
                }
              `}
            >
              <div className="flex items-center gap-3">
                {item.amount > 0 ? (
                  <TrendingUp size={16} className={item.type === 'total' ? 'text-white' : 'text-[#00B894]'} />
                ) : item.amount < 0 ? (
                  <TrendingDown size={16} className={item.type === 'total' ? 'text-white' : 'text-[#E17055]'} />
                ) : (
                  <Minus size={16} className="text-[#B2BEC3]" />
                )}
                <span className={`font-medium ${item.type === 'total' ? 'text-white' : 'text-[#2D3436]'}`}>
                  {item.label}
                </span>
              </div>
              <div className="flex items-center gap-6">
                <span className={`text-sm ${item.type === 'total' ? 'text-white/80' : 'text-[#636E72]'}`}>
                  {item.percentage.toFixed(1)}%
                </span>
                <span className={`font-bold min-w-[140px] text-right ${
                  item.type === 'total'
                    ? 'text-white'
                    : item.amount < 0
                    ? 'text-[#E17055]'
                    : 'text-[#2D3436]'
                }`}>
                  {item.amount < 0 ? '-' : ''}{formatCurrency(item.amount)}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
}
