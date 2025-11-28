'use client';

import { motion } from 'framer-motion';

interface CategoryData {
  category: string;
  sales: number;
  percentage: number;
  color: string;
}

interface CategoryTableProps {
  data: CategoryData[];
  title?: string;
}

const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export default function CategoryTable({ data, title = 'Venta por Categoría' }: CategoryTableProps) {
  const maxPercentage = Math.max(...data.map((d) => d.percentage));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
    >
      <h3 className="text-lg font-bold text-[#2D3436] mb-6">
        {title}
      </h3>
      <div className="space-y-4">
        {/* Header */}
        <div className="grid grid-cols-12 gap-2 text-xs text-[#636E72] font-medium pb-2 border-b border-gray-100">
          <div className="col-span-5">Categoría</div>
          <div className="col-span-4 text-right">Venta</div>
          <div className="col-span-3 text-right">%</div>
        </div>

        {/* Rows */}
        {data.map((item, index) => (
          <motion.div
            key={item.category}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * index }}
            className="grid grid-cols-12 gap-2 items-center"
          >
            <div className="col-span-5 flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-[#2D3436] truncate">
                {item.category}
              </span>
            </div>
            <div className="col-span-4 text-right text-sm font-medium text-[#2D3436]">
              {formatCurrency(item.sales)}
            </div>
            <div className="col-span-3 flex items-center justify-end gap-2">
              <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.percentage / maxPercentage) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.1 * index }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: item.color }}
                />
              </div>
              <span className="text-xs text-[#636E72] w-10 text-right">
                {item.percentage.toFixed(1)}%
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
