'use client';

import { useMemo } from 'react';
import {
  ShoppingBag,
  TrendingUp,
  Receipt,
  Target,
  CreditCard,
  FileText,
  Users,
  Maximize2,
} from 'lucide-react';
import { useFilters } from '@/contexts/FilterContext';
import {
  KPICard,
  SalesLineChart,
  HourlyBarChart,
  CategoryTable,
  EmployeeRanking,
} from '@/components/dashboard';
import {
  getTodaySales,
  getYesterdaySales,
  getMonthAccumulatedSales,
  getProjectedMonthSales,
  getMonthBudget,
  getAverageTicket,
  getTotalTransactions,
  getSalesPerEmployee,
  getSalesPerSquareMeter,
  getLast7DaysSales,
  getHourlySales,
  getSalesByCategory,
  getEmployeeRanking,
} from '@/data/mockData';

export default function DashboardPage() {
  const { selectedStore, dateRange } = useFilters();

  // Memoize data calculations
  const kpiData = useMemo(() => {
    const todaySales = getTodaySales(selectedStore);
    const yesterdaySales = getYesterdaySales(selectedStore);
    const monthAccumulated = getMonthAccumulatedSales(selectedStore);
    const monthProjected = getProjectedMonthSales(selectedStore);
    const monthBudget = getMonthBudget(selectedStore);
    const budgetPercentage = (monthAccumulated / monthBudget) * 100;
    const avgTicket = getAverageTicket(selectedStore, dateRange.start, dateRange.end);
    const transactions = getTotalTransactions(selectedStore, dateRange.start, dateRange.end);
    const salesPerEmployee = getSalesPerEmployee(selectedStore, dateRange.start, dateRange.end);
    const salesPerM2 = getSalesPerSquareMeter(selectedStore, dateRange.start, dateRange.end);

    return {
      todaySales,
      yesterdaySales,
      monthAccumulated,
      monthProjected,
      budgetPercentage,
      avgTicket,
      transactions,
      salesPerEmployee,
      salesPerM2,
    };
  }, [selectedStore, dateRange]);

  const chartData = useMemo(() => {
    return {
      last7Days: getLast7DaysSales(selectedStore),
      hourly: getHourlySales(selectedStore),
      categories: getSalesByCategory(selectedStore, dateRange.start, dateRange.end),
      employees: getEmployeeRanking(selectedStore, dateRange.start, dateRange.end),
    };
  }, [selectedStore, dateRange]);

  return (
    <div className="space-y-6">
      {/* KPIs Row 1 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          label="Venta del Día"
          value={kpiData.todaySales}
          previousValue={kpiData.yesterdaySales}
          format="currency"
          icon={ShoppingBag}
          color="#00B894"
          delay={0}
        />
        <KPICard
          label="Venta Acumulada Mes"
          value={kpiData.monthAccumulated}
          format="currencyCompact"
          icon={TrendingUp}
          color="#00CEC9"
          delay={1}
        />
        <KPICard
          label="Venta Proyectada Cierre"
          value={kpiData.monthProjected}
          format="currencyCompact"
          icon={Target}
          color="#74B9FF"
          delay={2}
        />
        <KPICard
          label="Venta vs Presupuesto"
          value={kpiData.budgetPercentage}
          format="percentage"
          icon={Receipt}
          color={kpiData.budgetPercentage >= 100 ? '#00B894' : '#FDCB6E'}
          delay={3}
        />
      </div>

      {/* KPIs Row 2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          label="Ticket Promedio"
          value={kpiData.avgTicket}
          format="currency"
          icon={CreditCard}
          color="#A29BFE"
          delay={4}
        />
        <KPICard
          label="Cantidad de Facturas"
          value={kpiData.transactions}
          format="number"
          icon={FileText}
          color="#FDCB6E"
          delay={5}
        />
        <KPICard
          label="Venta por Empleado"
          value={kpiData.salesPerEmployee}
          format="currencyCompact"
          icon={Users}
          color="#E17055"
          delay={6}
        />
        <KPICard
          label="Venta por m²"
          value={kpiData.salesPerM2}
          format="currency"
          icon={Maximize2}
          color="#00B894"
          delay={7}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          <SalesLineChart data={chartData.last7Days} />
          <HourlyBarChart data={chartData.hourly} />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <CategoryTable data={chartData.categories} />
          <EmployeeRanking
            data={chartData.employees}
            showStore={selectedStore === 'all'}
          />
        </div>
      </div>
    </div>
  );
}
