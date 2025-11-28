// Types for Percimon Dashboard

export interface Store {
  id: string;
  name: string;
  shortName: string;
  city: string;
  address: string;
  isActive: boolean;
}

export interface Employee {
  id: string;
  name: string;
  storeId: string;
  role: 'admin' | 'employee';
  isActive: boolean;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface DailySales {
  date: string;
  storeId: string;
  totalSales: number;
  transactions: number;
  averageTicket: number;
  salesByCategory: Record<string, number>;
}

export interface KPIData {
  label: string;
  value: number;
  previousValue: number;
  format: 'currency' | 'number' | 'percentage';
  trend: 'up' | 'down' | 'neutral';
}

export interface ChartDataPoint {
  date: string;
  value: number;
  [key: string]: string | number;
}

export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

export interface FilterState {
  dateRange: {
    start: Date;
    end: Date;
  };
  selectedStores: string[];
  selectedCategories: string[];
}

export interface PYGData {
  label: string;
  amount: number;
  percentage: number;
  isSubtotal?: boolean;
  isTotal?: boolean;
}
