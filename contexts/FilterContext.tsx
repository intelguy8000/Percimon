'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface DateRange {
  start: Date;
  end: Date;
  label: string;
}

interface FilterContextType {
  selectedStore: string;
  setSelectedStore: (store: string) => void;
  dateRange: DateRange;
  setDateRange: (range: DateRange) => void;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [selectedStore, setSelectedStore] = useState<string>('all');

  const today = new Date();
  const thirtyDaysAgo = new Date(today);
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const [dateRange, setDateRange] = useState<DateRange>({
    start: thirtyDaysAgo,
    end: today,
    label: 'Últimos 30 días',
  });

  return (
    <FilterContext.Provider
      value={{
        selectedStore,
        setSelectedStore,
        dateRange,
        setDateRange,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilters() {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  return context;
}
