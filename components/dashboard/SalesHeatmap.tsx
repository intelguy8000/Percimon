'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface HeatmapData {
  day: string;
  hour: number;
  value: number;
  dayIndex: number;
}

interface SalesHeatmapProps {
  data: HeatmapData[];
  maxValue: number;
  minValue: number;
}

const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(value);
};

function getColorIntensity(value: number, min: number, max: number): string {
  const normalized = (value - min) / (max - min);
  // From white to Percimon green
  const r = Math.round(255 - (255 - 0) * normalized);
  const g = Math.round(255 - (255 - 184) * normalized);
  const b = Math.round(255 - (255 - 148) * normalized);
  return `rgb(${r}, ${g}, ${b})`;
}

export default function SalesHeatmap({ data, maxValue, minValue }: SalesHeatmapProps) {
  const [hoveredCell, setHoveredCell] = useState<HeatmapData | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const hours = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
  const days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  // Group data by day
  const dataByDay = days.map((day) =>
    data.filter((d) => d.day === day).sort((a, b) => a.hour - b.hour)
  );

  const handleMouseEnter = (cell: HeatmapData, e: React.MouseEvent) => {
    setHoveredCell(cell);
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPosition({ x: rect.left + rect.width / 2, y: rect.top - 10 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
    >
      <div className="mb-6">
        <h3 className="text-lg font-bold text-[#2D3436]">
          Mapa de Calor - Patrones de Venta
        </h3>
        <p className="text-sm text-[#636E72]">Promedio de ventas por día y hora</p>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[600px]">
          {/* Hour labels */}
          <div className="flex mb-2">
            <div className="w-12 flex-shrink-0"></div>
            {hours.map((hour) => (
              <div
                key={hour}
                className="flex-1 text-center text-xs text-[#636E72] font-medium"
              >
                {hour}:00
              </div>
            ))}
          </div>

          {/* Heatmap rows */}
          <div className="space-y-1">
            {days.map((day, dayIdx) => (
              <div key={day} className="flex items-center">
                <div className="w-12 flex-shrink-0 text-sm font-medium text-[#2D3436]">
                  {day}
                </div>
                <div className="flex-1 flex gap-1">
                  {dataByDay[dayIdx].map((cell, hourIdx) => (
                    <motion.div
                      key={`${day}-${cell.hour}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (dayIdx * 12 + hourIdx) * 0.01 }}
                      className="flex-1 aspect-square rounded-md cursor-pointer transition-transform hover:scale-110 hover:z-10 relative"
                      style={{
                        backgroundColor: getColorIntensity(cell.value, minValue, maxValue),
                        minWidth: '32px',
                        minHeight: '32px',
                      }}
                      onMouseEnter={(e) => handleMouseEnter(cell, e)}
                      onMouseLeave={() => setHoveredCell(null)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="text-xs text-[#636E72]">Menor</span>
            <div className="flex gap-0.5">
              {[0, 0.25, 0.5, 0.75, 1].map((intensity) => (
                <div
                  key={intensity}
                  className="w-8 h-4 rounded"
                  style={{
                    backgroundColor: getColorIntensity(
                      minValue + (maxValue - minValue) * intensity,
                      minValue,
                      maxValue
                    ),
                  }}
                />
              ))}
            </div>
            <span className="text-xs text-[#636E72]">Mayor</span>
          </div>
        </div>
      </div>

      {/* Tooltip */}
      {hoveredCell && (
        <div
          className="fixed z-50 bg-white px-4 py-3 rounded-xl shadow-lg border border-gray-100 pointer-events-none transform -translate-x-1/2 -translate-y-full"
          style={{ left: tooltipPosition.x, top: tooltipPosition.y }}
        >
          <p className="text-sm font-medium text-[#2D3436]">
            {hoveredCell.day} a las {hoveredCell.hour}:00
          </p>
          <p className="text-lg font-bold text-[#00B894]">
            {formatCurrency(hoveredCell.value)}
          </p>
          <p className="text-xs text-[#636E72]">Promedio por hora</p>
        </div>
      )}
    </motion.div>
  );
}
