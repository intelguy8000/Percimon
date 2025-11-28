'use client';

import { Calendar, Store, Filter, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

interface FilterBarProps {
  showDateRange?: boolean;
  showStoreFilter?: boolean;
  showCategoryFilter?: boolean;
}

export default function FilterBar({
  showDateRange = true,
  showStoreFilter = true,
  showCategoryFilter = false,
}: FilterBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-wrap items-center gap-3 mb-6"
    >
      {showDateRange && (
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-[#2D3436] hover:border-[#00B894] transition-colors shadow-sm">
          <Calendar size={16} className="text-[#636E72]" />
          <span>Últimos 30 días</span>
          <ChevronDown size={16} className="text-[#B2BEC3]" />
        </button>
      )}

      {showStoreFilter && (
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-[#2D3436] hover:border-[#00B894] transition-colors shadow-sm">
          <Store size={16} className="text-[#636E72]" />
          <span>Todas las tiendas</span>
          <ChevronDown size={16} className="text-[#B2BEC3]" />
        </button>
      )}

      {showCategoryFilter && (
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-[#2D3436] hover:border-[#00B894] transition-colors shadow-sm">
          <Filter size={16} className="text-[#636E72]" />
          <span>Todas las categorías</span>
          <ChevronDown size={16} className="text-[#B2BEC3]" />
        </button>
      )}
    </motion.div>
  );
}
