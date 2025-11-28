import { DailySales, KPIData, PYGData } from '@/types';
import { stores } from './stores';
import { categories } from './categories';
import { employees } from './employees';

// Category distribution percentages
const categoryDistribution: Record<string, number> = {
  'helado-yogurt': 0.35,
  'mixo': 0.20,
  'yogurt-griego': 0.12,
  'helado-almendras': 0.10,
  'linea-origen': 0.08,
  'paletas': 0.07,
  'helado-sin-azucar': 0.05,
  'bebidas-adiciones': 0.03,
};

// Store performance multipliers (some stores sell more)
const storeMultipliers: Record<string, number> = {
  'laureles': 1.0,
  'tesoro': 1.35,
  'viva-envigado': 1.15,
  'santillana': 0.85,
  'parque-93': 1.25,
};

// Hourly distribution (peak hours)
const hourlyDistribution: Record<number, number> = {
  10: 0.04,
  11: 0.06,
  12: 0.10,
  13: 0.12,
  14: 0.09,
  15: 0.08,
  16: 0.10,
  17: 0.11,
  18: 0.12,
  19: 0.10,
  20: 0.06,
  21: 0.02,
};

// Generate daily sales for 2025
function generateDailySales(): DailySales[] {
  const sales: DailySales[] = [];
  const startDate = new Date('2025-01-01');
  const endDate = new Date('2025-11-28'); // Today's date

  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split('T')[0];
    const month = d.getMonth();
    const dayOfWeek = d.getDay();

    // Seasonality: Dec high, Jan-Feb low
    const seasonalMultiplier =
      month === 11 ? 1.4 : // December
      month === 0 ? 0.75 : // January
      month === 1 ? 0.8 : // February
      month === 5 || month === 6 ? 1.15 : // June-July (vacations)
      1.0;

    // Weekend boost
    const weekendMultiplier = (dayOfWeek === 0 || dayOfWeek === 6) ? 1.35 : 1.0;

    // Random daily variation
    const randomVariation = 0.85 + Math.random() * 0.3;

    for (const store of stores) {
      // Base daily sales: ~$2.5M per store per day = ~$75M/month
      const baseDailySales = 2500000;
      const storeMultiplier = storeMultipliers[store.id] || 1.0;

      const totalSales = Math.round(
        baseDailySales *
        storeMultiplier *
        seasonalMultiplier *
        weekendMultiplier *
        randomVariation
      );

      // Transactions: ticket promedio $18,000 - $25,000
      const avgTicket = 18000 + Math.random() * 7000;
      const transactions = Math.round(totalSales / avgTicket);

      // Sales by category
      const salesByCategory: Record<string, number> = {};
      let remaining = totalSales;

      const categoryIds = Object.keys(categoryDistribution);
      categoryIds.forEach((catId, index) => {
        if (index === categoryIds.length - 1) {
          salesByCategory[catId] = Math.max(0, remaining);
        } else {
          const baseShare = categoryDistribution[catId];
          const variation = baseShare * (0.9 + Math.random() * 0.2);
          const catSales = Math.round(totalSales * variation);
          salesByCategory[catId] = catSales;
          remaining -= catSales;
        }
      });

      // Hourly distribution
      const hourlyData: Record<number, number> = {};
      Object.entries(hourlyDistribution).forEach(([hour, pct]) => {
        const variation = pct * (0.85 + Math.random() * 0.3);
        hourlyData[parseInt(hour)] = Math.round(totalSales * variation);
      });

      sales.push({
        date: dateStr,
        storeId: store.id,
        totalSales,
        transactions,
        averageTicket: Math.round(totalSales / transactions),
        salesByCategory,
        hourlyData,
      } as DailySales & { hourlyData: Record<number, number> });
    }
  }

  return sales;
}

export const dailySales = generateDailySales();

// Get filtered sales data
export function getFilteredSales(
  storeId: string,
  startDate: Date,
  endDate: Date
): (DailySales & { hourlyData?: Record<number, number> })[] {
  return dailySales.filter((sale) => {
    const saleDate = new Date(sale.date);
    const matchesStore = storeId === 'all' || sale.storeId === storeId;
    const matchesDate = saleDate >= startDate && saleDate <= endDate;
    return matchesStore && matchesDate;
  });
}

// Get today's sales
export function getTodaySales(storeId: string): number {
  const today = new Date().toISOString().split('T')[0];
  const todaySales = dailySales.filter(
    (s) => s.date === today && (storeId === 'all' || s.storeId === storeId)
  );
  return todaySales.reduce((sum, s) => sum + s.totalSales, 0);
}

// Get yesterday's sales
export function getYesterdaySales(storeId: string): number {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];
  const sales = dailySales.filter(
    (s) => s.date === yesterdayStr && (storeId === 'all' || s.storeId === storeId)
  );
  return sales.reduce((sum, s) => sum + s.totalSales, 0);
}

// Get month accumulated sales
export function getMonthAccumulatedSales(storeId: string): number {
  const today = new Date();
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const sales = getFilteredSales(storeId, monthStart, today);
  return sales.reduce((sum, s) => sum + s.totalSales, 0);
}

// Get projected month end sales
export function getProjectedMonthSales(storeId: string): number {
  const today = new Date();
  const dayOfMonth = today.getDate();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const accumulated = getMonthAccumulatedSales(storeId);
  return Math.round((accumulated / dayOfMonth) * daysInMonth);
}

// Get budget (mock: 95% of projected for realism)
export function getMonthBudget(storeId: string): number {
  const baseMonthlyBudget = 75000000; // $75M per store
  if (storeId === 'all') {
    return baseMonthlyBudget * stores.length;
  }
  const multiplier = storeMultipliers[storeId] || 1.0;
  return Math.round(baseMonthlyBudget * multiplier);
}

// Get average ticket
export function getAverageTicket(storeId: string, startDate: Date, endDate: Date): number {
  const sales = getFilteredSales(storeId, startDate, endDate);
  const totalSales = sales.reduce((sum, s) => sum + s.totalSales, 0);
  const totalTransactions = sales.reduce((sum, s) => sum + s.transactions, 0);
  return totalTransactions > 0 ? Math.round(totalSales / totalTransactions) : 0;
}

// Get total transactions
export function getTotalTransactions(storeId: string, startDate: Date, endDate: Date): number {
  const sales = getFilteredSales(storeId, startDate, endDate);
  return sales.reduce((sum, s) => sum + s.transactions, 0);
}

// Get sales per employee
export function getSalesPerEmployee(storeId: string, startDate: Date, endDate: Date): number {
  const sales = getFilteredSales(storeId, startDate, endDate);
  const totalSales = sales.reduce((sum, s) => sum + s.totalSales, 0);
  const employeeCount = storeId === 'all'
    ? employees.length
    : employees.filter((e) => e.storeId === storeId).length;
  return employeeCount > 0 ? Math.round(totalSales / employeeCount) : 0;
}

// Get sales per m² (mock area data)
const storeAreas: Record<string, number> = {
  'laureles': 45,
  'tesoro': 38,
  'viva-envigado': 42,
  'santillana': 55,
  'parque-93': 40,
};

export function getSalesPerSquareMeter(storeId: string, startDate: Date, endDate: Date): number {
  const sales = getFilteredSales(storeId, startDate, endDate);
  const totalSales = sales.reduce((sum, s) => sum + s.totalSales, 0);
  const totalArea = storeId === 'all'
    ? Object.values(storeAreas).reduce((a, b) => a + b, 0)
    : storeAreas[storeId] || 40;
  return Math.round(totalSales / totalArea);
}

// Get last 7 days sales for chart
export function getLast7DaysSales(storeId: string): { day: string; sales: number; fullDate: string }[] {
  const result: { day: string; sales: number; fullDate: string }[] = [];
  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    const dayName = dayNames[date.getDay()];

    const daySales = dailySales
      .filter((s) => s.date === dateStr && (storeId === 'all' || s.storeId === storeId))
      .reduce((sum, s) => sum + s.totalSales, 0);

    result.push({
      day: dayName,
      sales: daySales,
      fullDate: dateStr,
    });
  }

  return result;
}

// Get hourly sales distribution
export function getHourlySales(storeId: string): { hour: string; sales: number }[] {
  const today = new Date();
  const last7Days = new Date(today);
  last7Days.setDate(last7Days.getDate() - 7);

  const sales = getFilteredSales(storeId, last7Days, today) as (DailySales & { hourlyData?: Record<number, number> })[];

  const hourlyTotals: Record<number, number> = {};

  for (let h = 10; h <= 21; h++) {
    hourlyTotals[h] = 0;
  }

  sales.forEach((s) => {
    if (s.hourlyData) {
      Object.entries(s.hourlyData).forEach(([hour, amount]) => {
        hourlyTotals[parseInt(hour)] = (hourlyTotals[parseInt(hour)] || 0) + amount;
      });
    }
  });

  // Average by number of days
  const numDays = 7;

  return Object.entries(hourlyTotals).map(([hour, total]) => ({
    hour: `${hour}:00`,
    sales: Math.round(total / numDays),
  }));
}

// Get sales by category
export function getSalesByCategory(
  storeId: string,
  startDate: Date,
  endDate: Date
): { category: string; sales: number; percentage: number; color: string }[] {
  const sales = getFilteredSales(storeId, startDate, endDate);

  const categoryTotals: Record<string, number> = {};
  categories.forEach((cat) => {
    categoryTotals[cat.id] = 0;
  });

  sales.forEach((s) => {
    Object.entries(s.salesByCategory).forEach(([catId, amount]) => {
      categoryTotals[catId] = (categoryTotals[catId] || 0) + amount;
    });
  });

  const totalSales = Object.values(categoryTotals).reduce((a, b) => a + b, 0);

  return categories
    .map((cat) => ({
      category: cat.name,
      sales: categoryTotals[cat.id] || 0,
      percentage: totalSales > 0 ? (categoryTotals[cat.id] / totalSales) * 100 : 0,
      color: cat.color,
    }))
    .sort((a, b) => b.sales - a.sales);
}

// Get employee ranking
export function getEmployeeRanking(
  storeId: string,
  startDate: Date,
  endDate: Date
): { rank: number; name: string; storeShortName: string; sales: number; transactions: number; avgTicket: number }[] {
  const filteredEmployees = storeId === 'all'
    ? employees
    : employees.filter((e) => e.storeId === storeId);

  const sales = getFilteredSales(storeId, startDate, endDate);
  const totalSales = sales.reduce((sum, s) => sum + s.totalSales, 0);
  const totalTransactions = sales.reduce((sum, s) => sum + s.transactions, 0);

  // Distribute sales among employees with some variation
  const employeeData = filteredEmployees.map((emp, index) => {
    const store = stores.find((s) => s.id === emp.storeId);
    const isAdmin = emp.role === 'admin';

    // Admins sell slightly more, add variation
    const baseShare = 1 / filteredEmployees.length;
    const variation = (0.7 + Math.random() * 0.6) * (isAdmin ? 1.15 : 1.0);
    const employeeSales = Math.round(totalSales * baseShare * variation);
    const employeeTransactions = Math.round(totalTransactions * baseShare * variation);

    return {
      name: emp.name,
      storeShortName: store?.shortName || '',
      sales: employeeSales,
      transactions: employeeTransactions,
      avgTicket: employeeTransactions > 0 ? Math.round(employeeSales / employeeTransactions) : 0,
    };
  });

  // Sort by sales and add rank
  return employeeData
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 10)
    .map((emp, index) => ({
      rank: index + 1,
      ...emp,
    }));
}

// P&G Data
export function getPYGData(storeId: string, startDate: Date, endDate: Date): PYGData[] {
  const sales = getFilteredSales(storeId, startDate, endDate);
  const totalSales = sales.reduce((sum, s) => sum + s.totalSales, 0);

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
