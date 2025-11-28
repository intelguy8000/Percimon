'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Store, ChevronDown, Check } from 'lucide-react';
import { useFilters } from '@/contexts/FilterContext';
import { stores } from '@/data/stores';

export default function StoreSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const { selectedStore, setSelectedStore } = useFilters();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const allStoresOption = { id: 'all', name: 'Todas las tiendas', shortName: 'Todas las tiendas' };
  const storeOptions = [allStoresOption, ...stores];

  const currentStore = storeOptions.find((s) => s.id === selectedStore) || allStoresOption;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2.5 bg-[#F8FFFE] border border-gray-200 rounded-xl text-sm text-[#2D3436] hover:border-[#00B894] transition-colors min-w-[200px]"
      >
        <Store size={16} className="text-[#636E72]" />
        <span className="flex-1 text-left truncate">{currentStore.shortName || currentStore.name}</span>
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
            className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden"
          >
            {storeOptions.map((store) => (
              <button
                key={store.id}
                onClick={() => {
                  setSelectedStore(store.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm text-left hover:bg-[#F8FFFE] transition-colors ${
                  selectedStore === store.id ? 'bg-[#00B894]/10 text-[#00B894]' : 'text-[#2D3436]'
                }`}
              >
                <span className="flex-1">{store.name}</span>
                {selectedStore === store.id && <Check size={16} className="text-[#00B894]" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
