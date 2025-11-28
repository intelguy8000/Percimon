'use client';

import { useMemo, useState } from 'react';
import {
  ShoppingBag,
  TrendingUp,
  Receipt,
  Target,
  CreditCard,
  FileText,
  Users,
  Maximize2,
  BarChart3,
  Sparkles,
} from 'lucide-react';
import { useFilters } from '@/contexts/FilterContext';
import {
  KPICard,
  SalesLineChart,
  HourlyBarChart,
  CategoryTable,
  EmployeeRanking,
  YearComparisonChart,
  MonthComparisonChart,
  WeeklyPatternChart,
  SalesHeatmap,
  TemperatureChart,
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
  getYearComparison,
  getMonthComparison,
  getWeeklyPattern,
  getHeatmapData,
  getTemperatureCorrelation,
} from '@/data/mockData';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const { selectedStore, dateRange } = useFilters();
  const [monthComparisonType, setMonthComparisonType] = useState<'previous' | 'lastYear'>('previous');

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

  const comparativeData = useMemo(() => {
    return {
      yearComparison: getYearComparison(selectedStore),
      monthComparison: getMonthComparison(selectedStore, monthComparisonType),
      weeklyPattern: getWeeklyPattern(selectedStore),
    };
  }, [selectedStore, monthComparisonType]);

  const advancedData = useMemo(() => {
    return {
      heatmap: getHeatmapData(selectedStore),
      temperature: getTemperatureCorrelation(selectedStore),
    };
  }, [selectedStore]);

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

      {/* Comparative Analysis Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center gap-3 mb-6 mt-8">
          <div className="p-2 bg-[#00B894]/10 rounded-xl">
            <BarChart3 size={24} className="text-[#00B894]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#2D3436]">Análisis Comparativo</h2>
            <p className="text-sm text-[#636E72]">Tendencias y patrones históricos</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Year comparison and Weekly pattern */}
          <div className="space-y-6">
            <YearComparisonChart
              data={comparativeData.yearComparison.data}
              total2024={comparativeData.yearComparison.total2024}
              total2025={comparativeData.yearComparison.total2025}
              growthPercent={comparativeData.yearComparison.growthPercent}
            />
            <WeeklyPatternChart
              data={comparativeData.weeklyPattern.data}
              bestDay={comparativeData.weeklyPattern.bestDay}
              worstDay={comparativeData.weeklyPattern.worstDay}
            />
          </div>

          {/* Right Column - Month comparison */}
          <div>
            <MonthComparisonChart
              currentData={comparativeData.monthComparison.currentData}
              previousData={comparativeData.monthComparison.previousData}
              currentTotal={comparativeData.monthComparison.currentTotal}
              previousTotal={comparativeData.monthComparison.previousTotal}
              diffAmount={comparativeData.monthComparison.diffAmount}
              diffPercent={comparativeData.monthComparison.diffPercent}
              currentLabel={comparativeData.monthComparison.currentLabel}
              previousLabel={comparativeData.monthComparison.previousLabel}
              onComparisonTypeChange={setMonthComparisonType}
              comparisonType={monthComparisonType}
            />
          </div>
        </div>
      </motion.div>

      {/* Advanced Analysis Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-6 mt-8">
          <div className="p-2 bg-[#A29BFE]/10 rounded-xl">
            <Sparkles size={24} className="text-[#A29BFE]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#2D3436]">Análisis Avanzado</h2>
            <p className="text-sm text-[#636E72]">Patrones de comportamiento y correlaciones</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left Column - Heatmap (60%) */}
          <div className="lg:col-span-3">
            <SalesHeatmap
              data={advancedData.heatmap.data}
              maxValue={advancedData.heatmap.maxValue}
              minValue={advancedData.heatmap.minValue}
            />
          </div>

          {/* Right Column - Temperature (40%) */}
          <div className="lg:col-span-2">
            <TemperatureChart
              data={advancedData.temperature.data}
              correlation={advancedData.temperature.correlation}
              insight={advancedData.temperature.insight}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
