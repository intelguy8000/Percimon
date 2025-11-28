import { DailySales, KPIData, ChartDataPoint, PYGData } from '@/types';
import { stores } from './stores';
import { categories } from './categories';

// Generate random sales data for the last 30 days
function generateDailySales(): DailySales[] {
  const sales: DailySales[] = [];
  const today = new Date();

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    for (const store of stores) {
      // Base sales vary by store
      const baseMultiplier =
        store.id === 'tesoro' ? 1.4 :
        store.id === 'parque-93' ? 1.3 :
        store.id === 'viva-envigado' ? 1.1 :
        store.id === 'santillana' ? 0.9 :
        1.0;

      // Weekend boost
      const dayOfWeek = date.getDay();
      const weekendBoost = (dayOfWeek === 0 || dayOfWeek === 6) ? 1.3 : 1.0;

      const baseSales = 2500000 + Math.random() * 1500000;
      const totalSales = Math.round(baseSales * baseMultiplier * weekendBoost);
      const transactions = Math.round(totalSales / (25000 + Math.random() * 10000));

      // Sales by category
      const salesByCategory: Record<string, number> = {};
      let remaining = totalSales;

      categories.forEach((cat, index) => {
        if (index === categories.length - 1) {
          salesByCategory[cat.id] = remaining;
        } else {
          const categoryShare = cat.id === 'helado-yogurt' ? 0.35 :
                               cat.id === 'linea-origen' ? 0.15 :
                               cat.id === 'mixo' ? 0.12 :
                               0.08 + Math.random() * 0.04;
          const catSales = Math.round(totalSales * categoryShare);
          salesByCategory[cat.id] = catSales;
          remaining -= catSales;
        }
      });

      sales.push({
        date: dateStr,
        storeId: store.id,
        totalSales,
        transactions,
        averageTicket: Math.round(totalSales / transactions),
        salesByCategory,
      });
    }
  }

  return sales;
}

export const dailySales = generateDailySales();

// KPI data for dashboard
export function getKPIData(): KPIData[] {
  const today = new Date();
  const currentMonth = dailySales.filter(s => {
    const sDate = new Date(s.date);
    return sDate.getMonth() === today.getMonth();
  });

  const lastMonth = dailySales.filter(s => {
    const sDate = new Date(s.date);
    const lastMonthDate = new Date(today);
    lastMonthDate.setMonth(lastMonthDate.getMonth() - 1);
    return sDate.getMonth() === lastMonthDate.getMonth();
  });

  const currentTotal = currentMonth.reduce((sum, s) => sum + s.totalSales, 0);
  const lastTotal = lastMonth.reduce((sum, s) => sum + s.totalSales, 0) || currentTotal * 0.95;

  const currentTransactions = currentMonth.reduce((sum, s) => sum + s.transactions, 0);
  const lastTransactions = lastMonth.reduce((sum, s) => sum + s.transactions, 0) || currentTransactions * 0.92;

  const currentAvgTicket = currentTotal / currentTransactions;
  const lastAvgTicket = lastTotal / lastTransactions;

  return [
    {
      label: 'Ventas del Mes',
      value: currentTotal,
      previousValue: lastTotal,
      format: 'currency',
      trend: currentTotal > lastTotal ? 'up' : 'down',
    },
    {
      label: 'Transacciones',
      value: currentTransactions,
      previousValue: lastTransactions,
      format: 'number',
      trend: currentTransactions > lastTransactions ? 'up' : 'down',
    },
    {
      label: 'Ticket Promedio',
      value: Math.round(currentAvgTicket),
      previousValue: Math.round(lastAvgTicket),
      format: 'currency',
      trend: currentAvgTicket > lastAvgTicket ? 'up' : 'down',
    },
    {
      label: 'Crecimiento',
      value: Math.round(((currentTotal - lastTotal) / lastTotal) * 100 * 10) / 10,
      previousValue: 0,
      format: 'percentage',
      trend: currentTotal > lastTotal ? 'up' : 'down',
    },
  ];
}

// Chart data for sales over time
export function getSalesChartData(): ChartDataPoint[] {
  const chartData: ChartDataPoint[] = [];
  const salesByDate = new Map<string, number>();

  dailySales.forEach(sale => {
    const current = salesByDate.get(sale.date) || 0;
    salesByDate.set(sale.date, current + sale.totalSales);
  });

  salesByDate.forEach((value, date) => {
    chartData.push({ date, value });
  });

  return chartData.sort((a, b) => a.date.localeCompare(b.date));
}

// Sales by store
export function getSalesByStore(): { store: string; sales: number }[] {
  const salesByStore = new Map<string, number>();

  dailySales.forEach(sale => {
    const current = salesByStore.get(sale.storeId) || 0;
    salesByStore.set(sale.storeId, current + sale.totalSales);
  });

  return stores.map(store => ({
    store: store.shortName,
    sales: salesByStore.get(store.id) || 0,
  }));
}

// Sales by category
export function getSalesByCategory(): { category: string; sales: number; color: string }[] {
  const salesByCat = new Map<string, number>();

  dailySales.forEach(sale => {
    Object.entries(sale.salesByCategory).forEach(([catId, amount]) => {
      const current = salesByCat.get(catId) || 0;
      salesByCat.set(catId, current + amount);
    });
  });

  return categories.map(cat => ({
    category: cat.name,
    sales: salesByCat.get(cat.id) || 0,
    color: cat.color,
  }));
}

// P&G Data
export function getPYGData(): PYGData[] {
  const totalSales = dailySales.reduce((sum, s) => sum + s.totalSales, 0);
  const costOfGoods = totalSales * 0.32;
  const grossProfit = totalSales - costOfGoods;
  const operatingExpenses = {
    labor: totalSales * 0.22,
    rent: totalSales * 0.08,
    utilities: totalSales * 0.03,
    marketing: totalSales * 0.04,
    other: totalSales * 0.05,
  };
  const totalOpex = Object.values(operatingExpenses).reduce((a, b) => a + b, 0);
  const operatingProfit = grossProfit - totalOpex;
  const taxes = operatingProfit * 0.19;
  const netProfit = operatingProfit - taxes;

  return [
    { label: 'Ventas Totales', amount: totalSales, percentage: 100 },
    { label: 'Costo de Ventas', amount: -costOfGoods, percentage: (costOfGoods / totalSales) * 100 },
    { label: 'Utilidad Bruta', amount: grossProfit, percentage: (grossProfit / totalSales) * 100, isSubtotal: true },
    { label: 'Mano de Obra', amount: -operatingExpenses.labor, percentage: (operatingExpenses.labor / totalSales) * 100 },
    { label: 'Arriendo', amount: -operatingExpenses.rent, percentage: (operatingExpenses.rent / totalSales) * 100 },
    { label: 'Servicios Públicos', amount: -operatingExpenses.utilities, percentage: (operatingExpenses.utilities / totalSales) * 100 },
    { label: 'Marketing', amount: -operatingExpenses.marketing, percentage: (operatingExpenses.marketing / totalSales) * 100 },
    { label: 'Otros Gastos', amount: -operatingExpenses.other, percentage: (operatingExpenses.other / totalSales) * 100 },
    { label: 'Utilidad Operacional', amount: operatingProfit, percentage: (operatingProfit / totalSales) * 100, isSubtotal: true },
    { label: 'Impuestos', amount: -taxes, percentage: (taxes / totalSales) * 100 },
    { label: 'Utilidad Neta', amount: netProfit, percentage: (netProfit / totalSales) * 100, isTotal: true },
  ];
}
