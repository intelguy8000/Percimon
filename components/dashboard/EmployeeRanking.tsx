'use client';

import { motion } from 'framer-motion';
import { Trophy, Medal } from 'lucide-react';

interface EmployeeData {
  rank: number;
  name: string;
  storeShortName: string;
  sales: number;
  transactions: number;
  avgTicket: number;
}

interface EmployeeRankingProps {
  data: EmployeeData[];
  showStore?: boolean;
}

const formatCurrency = (value: number): string => {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  }
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const getRankBadge = (rank: number) => {
  if (rank === 1) {
    return (
      <div className="w-6 h-6 bg-[#FDCB6E] rounded-full flex items-center justify-center">
        <Trophy size={14} className="text-white" />
      </div>
    );
  }
  if (rank === 2) {
    return (
      <div className="w-6 h-6 bg-[#B2BEC3] rounded-full flex items-center justify-center">
        <Medal size={14} className="text-white" />
      </div>
    );
  }
  if (rank === 3) {
    return (
      <div className="w-6 h-6 bg-[#E17055] rounded-full flex items-center justify-center">
        <Medal size={14} className="text-white" />
      </div>
    );
  }
  return (
    <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
      <span className="text-xs font-medium text-[#636E72]">{rank}</span>
    </div>
  );
};

export default function EmployeeRanking({ data, showStore = true }: EmployeeRankingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
    >
      <h3 className="text-lg font-bold text-[#2D3436] mb-6">
        Ranking de Vendedoras
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-xs text-[#636E72] font-medium border-b border-gray-100">
              <th className="text-left pb-3 pr-2">#</th>
              <th className="text-left pb-3 pr-2">Nombre</th>
              {showStore && <th className="text-left pb-3 pr-2 hidden sm:table-cell">Tienda</th>}
              <th className="text-right pb-3 pr-2">Venta</th>
              <th className="text-right pb-3 pr-2 hidden md:table-cell">Facturas</th>
              <th className="text-right pb-3">Ticket</th>
            </tr>
          </thead>
          <tbody>
            {data.map((employee, index) => (
              <motion.tr
                key={`${employee.name}-${employee.rank}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * index }}
                className={`border-b border-gray-50 ${
                  employee.rank <= 3 ? 'bg-[#F8FFFE]' : ''
                }`}
              >
                <td className="py-3 pr-2">
                  {getRankBadge(employee.rank)}
                </td>
                <td className="py-3 pr-2">
                  <span className="text-sm font-medium text-[#2D3436]">
                    {employee.name}
                  </span>
                </td>
                {showStore && (
                  <td className="py-3 pr-2 hidden sm:table-cell">
                    <span className="text-xs text-[#636E72] bg-gray-100 px-2 py-1 rounded-lg">
                      {employee.storeShortName}
                    </span>
                  </td>
                )}
                <td className="py-3 pr-2 text-right">
                  <span className="text-sm font-bold text-[#00B894]">
                    {formatCurrency(employee.sales)}
                  </span>
                </td>
                <td className="py-3 pr-2 text-right hidden md:table-cell">
                  <span className="text-sm text-[#2D3436]">
                    {employee.transactions.toLocaleString('es-CO')}
                  </span>
                </td>
                <td className="py-3 text-right">
                  <span className="text-sm text-[#636E72]">
                    {formatCurrency(employee.avgTicket)}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
