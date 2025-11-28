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

// ============================================
// COMPARATIVE DATA FUNCTIONS
// ============================================

// Generate 2024 sales (15-20% less than 2025 equivalent)
function get2024MonthlySales(storeId: string, month: number): number {
  // Use a seeded approach for consistent 2024 data
  const baseMonthlySales = 75000000; // $75M per store per month
  const storeCount = storeId === 'all' ? stores.length : 1;
  const storeMultiplier = storeId === 'all' ? 1 : (storeMultipliers[storeId] || 1);

  // Seasonality for 2024
  const seasonalMultiplier =
    month === 11 ? 1.35 : // December
    month === 0 ? 0.72 : // January
    month === 1 ? 0.78 : // February
    month === 5 || month === 6 ? 1.12 : // June-July
    1.0;

  // 2024 was 15-20% lower
  const yearMultiplier = 0.82 + (month * 0.005); // Slight variation by month

  // Add some randomness but keep it consistent
  const seed = month * 1000 + (storeId === 'all' ? 999 : storeId.charCodeAt(0));
  const pseudoRandom = Math.sin(seed) * 0.5 + 0.5;
  const variation = 0.95 + pseudoRandom * 0.1;

  return Math.round(
    baseMonthlySales *
    storeCount *
    storeMultiplier *
    seasonalMultiplier *
    yearMultiplier *
    variation
  );
}

// Get Year vs Year comparison data
export function getYearComparison(storeId: string): {
  data: { month: string; year2024: number; year2025: number }[];
  total2024: number;
  total2025: number;
  growthPercent: number;
} {
  const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const currentMonth = new Date().getMonth(); // 0-11 (Nov = 10)

  const data: { month: string; year2024: number; year2025: number }[] = [];
  let total2024 = 0;
  let total2025 = 0;

  for (let month = 0; month <= currentMonth; month++) {
    // Get 2024 data
    const sales2024 = get2024MonthlySales(storeId, month);

    // Get 2025 data from actual dailySales
    const monthStart = new Date(2025, month, 1);
    const monthEnd = new Date(2025, month + 1, 0);
    const sales2025Data = getFilteredSales(storeId, monthStart, monthEnd);
    const sales2025 = sales2025Data.reduce((sum, s) => sum + s.totalSales, 0);

    data.push({
      month: monthNames[month],
      year2024: sales2024,
      year2025: sales2025,
    });

    total2024 += sales2024;
    total2025 += sales2025;
  }

  const growthPercent = total2024 > 0 ? ((total2025 - total2024) / total2024) * 100 : 0;

  return { data, total2024, total2025, growthPercent };
}

// Get Month vs Month comparison data
export function getMonthComparison(
  storeId: string,
  comparisonType: 'previous' | 'lastYear'
): {
  currentData: { day: number; sales: number }[];
  previousData: { day: number; sales: number }[];
  currentTotal: number;
  previousTotal: number;
  diffAmount: number;
  diffPercent: number;
  currentLabel: string;
  previousLabel: string;
} {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const currentDay = today.getDate();

  let previousMonth: number;
  let previousYear: number;
  let currentLabel: string;
  let previousLabel: string;

  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  if (comparisonType === 'previous') {
    previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    previousYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    currentLabel = monthNames[currentMonth];
    previousLabel = monthNames[previousMonth];
  } else {
    previousMonth = currentMonth;
    previousYear = currentYear - 1;
    currentLabel = `${monthNames[currentMonth]} ${currentYear}`;
    previousLabel = `${monthNames[currentMonth]} ${previousYear}`;
  }

  // Get current month data (day by day)
  const currentData: { day: number; sales: number }[] = [];
  const daysInCurrentMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  for (let day = 1; day <= Math.min(currentDay, daysInCurrentMonth); day++) {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const daySales = dailySales
      .filter((s) => s.date === dateStr && (storeId === 'all' || s.storeId === storeId))
      .reduce((sum, s) => sum + s.totalSales, 0);
    currentData.push({ day, sales: daySales });
  }

  // Get previous period data
  const previousData: { day: number; sales: number }[] = [];
  const daysInPreviousMonth = new Date(previousYear, previousMonth + 1, 0).getDate();

  for (let day = 1; day <= daysInPreviousMonth; day++) {
    let daySales: number;

    if (previousYear === 2024) {
      // Generate 2024 data
      const monthTotal = get2024MonthlySales(storeId, previousMonth);
      // Distribute across days with weekend variation
      const date = new Date(previousYear, previousMonth, day);
      const dayOfWeek = date.getDay();
      const weekendBoost = (dayOfWeek === 0 || dayOfWeek === 6) ? 1.3 : 1.0;
      const baseDailySales = monthTotal / daysInPreviousMonth;
      daySales = Math.round(baseDailySales * weekendBoost * (0.9 + Math.sin(day) * 0.1 + 0.1));
    } else {
      // Get from actual data
      const dateStr = `${previousYear}-${String(previousMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      daySales = dailySales
        .filter((s) => s.date === dateStr && (storeId === 'all' || s.storeId === storeId))
        .reduce((sum, s) => sum + s.totalSales, 0);
    }
    previousData.push({ day, sales: daySales });
  }

  const currentTotal = currentData.reduce((sum, d) => sum + d.sales, 0);
  // For fair comparison, only count same number of days
  const comparableDays = Math.min(currentData.length, previousData.length);
  const previousTotal = previousData.slice(0, comparableDays).reduce((sum, d) => sum + d.sales, 0);

  const diffAmount = currentTotal - previousTotal;
  const diffPercent = previousTotal > 0 ? (diffAmount / previousTotal) * 100 : 0;

  return {
    currentData,
    previousData,
    currentTotal,
    previousTotal,
    diffAmount,
    diffPercent,
    currentLabel,
    previousLabel,
  };
}

// Get weekly pattern (accumulated by day of week)
export function getWeeklyPattern(storeId: string): {
  data: { day: string; sales: number; isHighest: boolean }[];
  bestDay: string;
  worstDay: string;
} {
  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const dayTotals: number[] = [0, 0, 0, 0, 0, 0, 0];
  const dayCounts: number[] = [0, 0, 0, 0, 0, 0, 0];

  // Accumulate from all 2025 data
  dailySales.forEach((sale) => {
    if (storeId === 'all' || sale.storeId === storeId) {
      const date = new Date(sale.date);
      const dayOfWeek = date.getDay();
      dayTotals[dayOfWeek] += sale.totalSales;
      dayCounts[dayOfWeek]++;
    }
  });

  // Calculate averages and find highest/lowest
  const averages = dayTotals.map((total, i) =>
    dayCounts[i] > 0 ? Math.round(total / dayCounts[i]) : 0
  );

  const maxSales = Math.max(...averages);
  const minSales = Math.min(...averages.filter(a => a > 0));

  const highestIndex = averages.indexOf(maxSales);
  const lowestIndex = averages.indexOf(minSales);

  // Reorder to start from Monday (index 1)
  const data = [1, 2, 3, 4, 5, 6, 0].map((dayIndex) => ({
    day: dayNames[dayIndex],
    sales: averages[dayIndex],
    isHighest: dayIndex === highestIndex,
  }));

  return {
    data,
    bestDay: dayNames[highestIndex],
    worstDay: dayNames[lowestIndex],
  };
}

// ============================================
// HEATMAP DAY/HOUR DATA
// ============================================

// Day/Hour intensity multipliers for realistic patterns
const dayHourMultipliers: Record<number, Record<number, number>> = {
  // Sunday (0)
  0: { 10: 0.6, 11: 0.8, 12: 1.1, 13: 1.3, 14: 1.4, 15: 1.5, 16: 1.4, 17: 1.3, 18: 1.1, 19: 0.9, 20: 0.6, 21: 0.3 },
  // Monday (1)
  1: { 10: 0.4, 11: 0.5, 12: 0.9, 13: 1.0, 14: 0.8, 15: 0.7, 16: 0.8, 17: 0.9, 18: 1.0, 19: 0.8, 20: 0.5, 21: 0.2 },
  // Tuesday (2)
  2: { 10: 0.3, 11: 0.5, 12: 0.8, 13: 0.9, 14: 0.7, 15: 0.6, 16: 0.7, 17: 0.8, 18: 0.9, 19: 0.7, 20: 0.4, 21: 0.2 },
  // Wednesday (3)
  3: { 10: 0.4, 11: 0.5, 12: 0.9, 13: 1.0, 14: 0.8, 15: 0.7, 16: 0.8, 17: 0.9, 18: 1.0, 19: 0.8, 20: 0.5, 21: 0.2 },
  // Thursday (4)
  4: { 10: 0.5, 11: 0.6, 12: 1.0, 13: 1.1, 14: 0.9, 15: 0.8, 16: 0.9, 17: 1.0, 18: 1.1, 19: 0.9, 20: 0.6, 21: 0.3 },
  // Friday (5)
  5: { 10: 0.5, 11: 0.7, 12: 1.0, 13: 1.1, 14: 1.0, 15: 1.0, 16: 1.2, 17: 1.4, 18: 1.5, 19: 1.3, 20: 0.9, 21: 0.4 },
  // Saturday (6)
  6: { 10: 0.7, 11: 0.9, 12: 1.2, 13: 1.3, 14: 1.4, 15: 1.6, 16: 1.7, 17: 1.6, 18: 1.4, 19: 1.1, 20: 0.7, 21: 0.3 },
};

export function getHeatmapData(storeId: string): {
  data: { day: string; hour: number; value: number; dayIndex: number }[];
  maxValue: number;
  minValue: number;
} {
  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const hours = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];

  // Base hourly sales (average)
  const baseHourlySales = storeId === 'all' ? 1200000 : 250000; // Higher for all stores

  const data: { day: string; hour: number; value: number; dayIndex: number }[] = [];
  let maxValue = 0;
  let minValue = Infinity;

  // Reorder days to start from Monday
  const dayOrder = [1, 2, 3, 4, 5, 6, 0]; // Mon, Tue, Wed, Thu, Fri, Sat, Sun

  dayOrder.forEach((dayIndex, rowIndex) => {
    hours.forEach((hour) => {
      const multiplier = dayHourMultipliers[dayIndex][hour] || 1;
      // Add some randomness for realism
      const variation = 0.9 + Math.sin(dayIndex * 7 + hour) * 0.1 + 0.1;
      const value = Math.round(baseHourlySales * multiplier * variation);

      data.push({
        day: dayNames[dayIndex],
        hour,
        value,
        dayIndex: rowIndex,
      });

      if (value > maxValue) maxValue = value;
      if (value < minValue) minValue = value;
    });
  });

  return { data, maxValue, minValue };
}

// ============================================
// TEMPERATURE CORRELATION DATA
// ============================================

// Medellín temperature patterns (22-28°C range)
function getWeeklyTemperature(weekNumber: number): number {
  // Warmer in Dec-Feb (weeks 48-52, 1-8), cooler in Jun-Aug (weeks 22-35)
  const baseTemp = 24;
  // Seasonal variation
  const seasonalOffset = Math.sin((weekNumber - 10) * (Math.PI / 26)) * 2.5;
  // Random daily variation
  const randomVariation = (Math.sin(weekNumber * 3.7) * 0.5 + 0.5) * 1.5 - 0.75;

  return Math.round((baseTemp + seasonalOffset + randomVariation) * 10) / 10;
}

export function getTemperatureCorrelation(storeId: string): {
  data: { week: number; weekLabel: string; sales: number; temperature: number }[];
  correlation: number;
  insight: string;
} {
  const data: { week: number; weekLabel: string; sales: number; temperature: number }[] = [];

  // Get last 52 weeks of data
  const today = new Date();
  const currentWeek = Math.ceil((today.getTime() - new Date(today.getFullYear(), 0, 1).getTime()) / (7 * 24 * 60 * 60 * 1000));

  for (let i = 51; i >= 0; i--) {
    const weekNum = currentWeek - i;
    const adjustedWeek = weekNum <= 0 ? weekNum + 52 : weekNum;

    // Get temperature for this week
    const temperature = getWeeklyTemperature(adjustedWeek);

    // Calculate week date range for label
    const weekStart = new Date(today);
    weekStart.setDate(weekStart.getDate() - (i * 7) - weekStart.getDay());
    const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const weekLabel = `${weekStart.getDate()} ${monthNames[weekStart.getMonth()]}`;

    // Calculate sales for this week
    const weekEndDate = new Date(weekStart);
    weekEndDate.setDate(weekEndDate.getDate() + 6);

    let weeklySales = 0;
    const weekStartStr = weekStart.toISOString().split('T')[0];
    const weekEndStr = weekEndDate.toISOString().split('T')[0];

    // Get actual sales data if available, otherwise generate based on temperature
    const salesData = dailySales.filter((s) => {
      if (storeId !== 'all' && s.storeId !== storeId) return false;
      return s.date >= weekStartStr && s.date <= weekEndStr;
    });

    if (salesData.length > 0) {
      weeklySales = salesData.reduce((sum, s) => sum + s.totalSales, 0);
    } else {
      // Generate estimated sales based on temperature correlation
      const baseSales = storeId === 'all' ? 85000000 : 17000000; // Weekly base
      // Temperature effect: +8% per degree above 24°C
      const tempEffect = 1 + ((temperature - 24) * 0.032);
      // Seasonal effect
      const seasonalEffect = 1 + Math.sin((adjustedWeek - 10) * (Math.PI / 26)) * 0.15;
      weeklySales = Math.round(baseSales * tempEffect * seasonalEffect * (0.95 + Math.sin(adjustedWeek * 2.3) * 0.05 + 0.05));
    }

    data.push({
      week: 52 - i,
      weekLabel,
      sales: weeklySales,
      temperature,
    });
  }

  // Calculate correlation coefficient
  const n = data.length;
  const sumX = data.reduce((sum, d) => sum + d.temperature, 0);
  const sumY = data.reduce((sum, d) => sum + d.sales, 0);
  const sumXY = data.reduce((sum, d) => sum + d.temperature * d.sales, 0);
  const sumX2 = data.reduce((sum, d) => sum + d.temperature * d.temperature, 0);
  const sumY2 = data.reduce((sum, d) => sum + d.sales * d.sales, 0);

  const correlation = (n * sumXY - sumX * sumY) /
    Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));

  const roundedCorrelation = Math.round(correlation * 100) / 100;

  // Generate insight based on correlation
  let insight: string;
  if (roundedCorrelation > 0.6) {
    insight = `Correlación: +${roundedCorrelation.toFixed(2)} - Las ventas aumentan ~8% por cada 5°C`;
  } else if (roundedCorrelation > 0.3) {
    insight = `Correlación moderada: +${roundedCorrelation.toFixed(2)} - El clima tiene impacto en ventas`;
  } else {
    insight = `Correlación baja: ${roundedCorrelation.toFixed(2)} - Otros factores son más relevantes`;
  }

  return { data, correlation: roundedCorrelation, insight };
}

// ============================================
// PREDICTION / ML SIMULATION DATA
// ============================================

export interface PredictionWeek {
  week: number;
  date: string;
  dateLabel: string;
  estimatedSales: number;
  lowerBound: number;
  upperBound: number;
  isHoliday: boolean;
  holidayName?: string;
}

export interface HistoricalWeek {
  week: number;
  date: string;
  dateLabel: string;
  sales: number;
  backtestPrediction?: number; // Model's prediction for this historical week (backtesting)
}

export interface PredictionData {
  historicalData: HistoricalWeek[];
  predictionData: PredictionWeek[];
  kpis: {
    nextMonthSales: number;
    weeklyAverage: number;
    trend: 'up' | 'down' | 'stable';
    trendPercent: number;
    confidence: number;
    mape: number;
    r2: number;
  };
  validation: {
    mae: number;
    mape: number;
    r2: number;
  };
  modelInfo: {
    trainingStart: string;
    trainingEnd: string;
    totalWeeks: number;
  };
}

// Seasonal indices by month (Colombian patterns)
const seasonalIndices: Record<number, number> = {
  0: 0.78,  // January - post-holiday drop
  1: 0.85,  // February - recovery starts
  2: 0.92,  // March
  3: 0.95,  // April - Semana Santa boost
  4: 0.98,  // May - Mothers day
  5: 1.02,  // June - mid-year vacation start
  6: 1.08,  // July - vacation peak
  7: 0.95,  // August
  8: 0.92,  // September
  9: 1.05,  // October - Halloween
  10: 1.10, // November - pre-holiday
  11: 1.35, // December - Christmas season
};

// Holiday weeks in Colombia 2025/2026
const holidayWeeks: Record<string, { name: string; boost: number }> = {
  '2025-12-01': { name: 'Puente festivo', boost: 1.08 },
  '2025-12-08': { name: 'Navidad', boost: 1.15 },
  '2025-12-15': { name: 'Navidad', boost: 1.25 },
  '2025-12-22': { name: 'Navidad/Año Nuevo', boost: 1.40 },
  '2025-12-29': { name: 'Año Nuevo', boost: 1.20 },
  '2026-01-05': { name: 'Reyes', boost: 0.85 },
  '2026-01-12': { name: '', boost: 0.75 },
  '2026-01-19': { name: '', boost: 0.78 },
  '2026-01-26': { name: '', boost: 0.80 },
  '2026-02-02': { name: '', boost: 0.82 },
  '2026-02-09': { name: '', boost: 0.85 },
  '2026-02-16': { name: '', boost: 0.88 },
};

// Simulated Holt-Winters prediction function
function predictWeeklySales(
  baseWeeklySales: number,
  weekDate: Date,
  trend: number
): { estimate: number; lower: number; upper: number } {
  const month = weekDate.getMonth();
  const weekStr = weekDate.toISOString().split('T')[0];

  // Apply seasonal index
  const seasonalMultiplier = seasonalIndices[month] || 1.0;

  // Apply holiday boost if applicable
  const holidayInfo = holidayWeeks[weekStr];
  const holidayMultiplier = holidayInfo?.boost || 1.0;

  // Calculate weeks from today for trend
  const today = new Date();
  const weeksFromNow = Math.ceil((weekDate.getTime() - today.getTime()) / (7 * 24 * 60 * 60 * 1000));

  // Apply linear trend (slightly positive growth)
  const trendMultiplier = 1 + (trend * weeksFromNow);

  // Final estimate
  const estimate = Math.round(
    baseWeeklySales * seasonalMultiplier * holidayMultiplier * trendMultiplier
  );

  // Confidence band (±10% base, increases with horizon)
  const uncertaintyFactor = 0.10 + (weeksFromNow * 0.005); // Uncertainty grows over time
  const lower = Math.round(estimate * (1 - uncertaintyFactor));
  const upper = Math.round(estimate * (1 + uncertaintyFactor));

  return { estimate, lower, upper };
}

export function getPredictionData(storeId: string): PredictionData {
  const today = new Date();
  const monthNames = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

  // Calculate base weekly sales from historical data
  const last8Weeks = new Date(today);
  last8Weeks.setDate(last8Weeks.getDate() - 56);

  const recentSales = getFilteredSales(storeId, last8Weeks, today);
  const totalRecentSales = recentSales.reduce((sum, s) => sum + s.totalSales, 0);
  const baseWeeklySales = Math.round(totalRecentSales / 8);

  // Trend calculation (weekly growth rate)
  const trend = 0.0018; // ~0.18% weekly growth = ~9.4% annual

  // Generate historical data (last 26 weeks) with backtesting predictions
  const historicalData: HistoricalWeek[] = [];
  for (let i = 25; i >= 0; i--) {
    const weekStart = new Date(today);
    weekStart.setDate(weekStart.getDate() - (i * 7) - weekStart.getDay() + 1); // Monday

    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);

    const weekStartStr = weekStart.toISOString().split('T')[0];
    const weekEndStr = weekEnd.toISOString().split('T')[0];

    const salesData = dailySales.filter((s) => {
      if (storeId !== 'all' && s.storeId !== storeId) return false;
      return s.date >= weekStartStr && s.date <= weekEndStr;
    });

    const weeklySales = salesData.reduce((sum, s) => sum + s.totalSales, 0);
    const actualSales = weeklySales || Math.round(baseWeeklySales * (0.9 + Math.random() * 0.2));

    // Generate backtesting prediction (what the model would have predicted)
    // Add small random error (~3% MAPE) to simulate realistic backtesting
    const errorPercent = (Math.random() - 0.5) * 0.06; // -3% to +3% error
    const backtestPrediction = Math.round(actualSales * (1 + errorPercent));

    historicalData.push({
      week: 26 - i,
      date: weekStartStr,
      dateLabel: `${weekStart.getDate()} ${monthNames[weekStart.getMonth()]}`,
      sales: actualSales,
      backtestPrediction,
    });
  }

  // Generate predictions (next 12 weeks)
  const predictionData: PredictionWeek[] = [];
  let nextMonthSales = 0;

  for (let i = 1; i <= 12; i++) {
    const weekStart = new Date(today);
    weekStart.setDate(weekStart.getDate() + ((i - 1) * 7) + (7 - weekStart.getDay()) + 1); // Next Monday

    const weekStartStr = weekStart.toISOString().split('T')[0];
    const holidayInfo = holidayWeeks[weekStartStr];

    const { estimate, lower, upper } = predictWeeklySales(baseWeeklySales, weekStart, trend);

    // Accumulate first 4 weeks for next month total
    if (i <= 4) {
      nextMonthSales += estimate;
    }

    predictionData.push({
      week: i,
      date: weekStartStr,
      dateLabel: `${weekStart.getDate()} ${monthNames[weekStart.getMonth()]} ${weekStart.getFullYear()}`,
      estimatedSales: estimate,
      lowerBound: lower,
      upperBound: upper,
      isHoliday: !!holidayInfo?.name,
      holidayName: holidayInfo?.name,
    });
  }

  const weeklyAverage = Math.round(nextMonthSales / 4);

  // Calculate vs previous month
  const lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);
  const lastMonthSales = getFilteredSales(storeId, lastMonthStart, lastMonthEnd)
    .reduce((sum, s) => sum + s.totalSales, 0);

  const trendPercent = lastMonthSales > 0
    ? ((nextMonthSales - lastMonthSales) / lastMonthSales) * 100
    : 9.1;

  return {
    historicalData,
    predictionData,
    kpis: {
      nextMonthSales,
      weeklyAverage,
      trend: trendPercent > 2 ? 'up' : trendPercent < -2 ? 'down' : 'stable',
      trendPercent: Math.round(trendPercent * 10) / 10,
      confidence: 96,
      mape: 2.8,
      r2: 0.89,
    },
    validation: {
      mae: 3200000, // $3.2M
      mape: 2.8,
      r2: 0.89,
    },
    modelInfo: {
      trainingStart: '4/2/2023',
      trainingEnd: '25/11/2025',
      totalWeeks: 143,
    },
  };
}
