'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronDown, Check } from 'lucide-react';
import { useFilters } from '@/contexts/FilterContext';

const dateRangeOptions = [
  { label: 'Hoy', days: 0 },
  { label: 'Ayer', days: 1 },
  { label: 'Últimos 7 días', days: 7 },
  { label: 'Últimos 15 días', days: 15 },
  { label: 'Últimos 30 días', days: 30 },
  { label: 'Este mes', days: -1 }, // Special case
  { label: 'Mes anterior', days: -2 }, // Special case
];

export default function DateRangePicker() {
  const [isOpen, setIsOpen] = useState(false);
  const { dateRange, setDateRange } = useFilters();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (option: { label: string; days: number }) => {
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    let start: Date;
    let end: Date = new Date(today);

    if (option.days === 0) {
      // Today
      start = new Date(today);
      start.setHours(0, 0, 0, 0);
    } else if (option.days === 1) {
      // Yesterday
      start = new Date(today);
      start.setDate(start.getDate() - 1);
      start.setHours(0, 0, 0, 0);
      end = new Date(start);
      end.setHours(23, 59, 59, 999);
    } else if (option.days === -1) {
      // This month
      start = new Date(today.getFullYear(), today.getMonth(), 1);
      end = new Date(today);
    } else if (option.days === -2) {
      // Last month
      start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      end = new Date(today.getFullYear(), today.getMonth(), 0);
    } else {
      // Last X days
      start = new Date(today);
      start.setDate(start.getDate() - option.days + 1);
      start.setHours(0, 0, 0, 0);
    }

    setDateRange({ start, end, label: option.label });
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2.5 bg-[#F8FFFE] border border-gray-200 rounded-xl text-sm text-[#2D3436] hover:border-[#00B894] transition-colors min-w-[180px]"
      >
        <Calendar size={16} className="text-[#636E72]" />
        <span className="flex-1 text-left">{dateRange.label}</span>
        <ChevronDown
          size={16}
          className={`text-[#B2BEC3] transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full right-0 mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden"
          >
            {dateRangeOptions.map((option) => (
              <button
                key={option.label}
                onClick={() => handleSelect(option)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm text-left hover:bg-[#F8FFFE] transition-colors ${
                  dateRange.label === option.label ? 'bg-[#00B894]/10 text-[#00B894]' : 'text-[#2D3436]'
                }`}
              >
                <span className="flex-1">{option.label}</span>
                {dateRange.label === option.label && <Check size={16} className="text-[#00B894]" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
