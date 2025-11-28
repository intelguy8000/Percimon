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
  ChevronDown,
  DollarSign,
  Flame,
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
import { motion, AnimatePresence } from 'framer-motion';

type TabId = 'resumen' | 'ventas' | 'comparativo' | 'analisis' | 'equipo';

interface Tab {
  id: TabId;
  label: string;
  icon: React.ReactNode;
}

const tabs: Tab[] = [
  { id: 'resumen', label: 'Resumen', icon: <BarChart3 size={16} /> },
  { id: 'ventas', label: 'Ventas', icon: <DollarSign size={16} /> },
  { id: 'comparativo', label: 'Comparativo', icon: <TrendingUp size={16} /> },
  { id: 'analisis', label: 'Análisis', icon: <Flame size={16} /> },
  { id: 'equipo', label: 'Equipo', icon: <Users size={16} /> },
];

export default function DashboardPage() {
  const { selectedStore, dateRange } = useFilters();
  const [activeTab, setActiveTab] = useState<TabId>('resumen');
  const [monthComparisonType, setMonthComparisonType] = useState<'previous' | 'lastYear'>('previous');
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);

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

  const activeTabData = tabs.find((t) => t.id === activeTab);

  // Tab content components
  const renderTabContent = () => {
    switch (activeTab) {
      case 'resumen':
        return (
          <motion.div
            key="resumen"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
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
              <SalesLineChart data={chartData.last7Days} />
              <CategoryTable data={chartData.categories.slice(0, 5)} title="Top 5 Categorías" />
            </div>
          </motion.div>
        );

      case 'ventas':
        return (
          <motion.div
            key="ventas"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SalesLineChart data={chartData.last7Days} />
              <HourlyBarChart data={chartData.hourly} />
            </div>

            {/* Full Category Table */}
            <CategoryTable data={chartData.categories} />
          </motion.div>
        );

      case 'comparativo':
        return (
          <motion.div
            key="comparativo"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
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
        );

      case 'analisis':
        return (
          <motion.div
            key="analisis"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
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
        );

      case 'equipo':
        return (
          <motion.div
            key="equipo"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Team KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <KPICard
                label="Venta por Empleado"
                value={kpiData.salesPerEmployee}
                format="currencyCompact"
                icon={Users}
                color="#E17055"
                delay={0}
              />
              <KPICard
                label="Venta por m²"
                value={kpiData.salesPerM2}
                format="currency"
                icon={Maximize2}
                color="#00B894"
                delay={1}
              />
            </div>

            {/* Employee Ranking */}
            <EmployeeRanking
              data={chartData.employees}
              showStore={selectedStore === 'all'}
            />
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-2">
        {/* Desktop Tabs */}
        <div className="hidden md:flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                ${
                  activeTab === tab.id
                    ? 'bg-[#00B894]/10 text-[#00B894]'
                    : 'text-[#636E72] hover:bg-gray-50 hover:text-[#2D3436]'
                }
              `}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Mobile Dropdown */}
        <div className="md:hidden relative">
          <button
            onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[#00B894]/10 text-[#00B894]"
          >
            <div className="flex items-center gap-2">
              {activeTabData?.icon}
              <span className="font-medium">{activeTabData?.label}</span>
            </div>
            <ChevronDown
              size={18}
              className={`transition-transform ${mobileDropdownOpen ? 'rotate-180' : ''}`}
            />
          </button>

          <AnimatePresence>
            {mobileDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl border border-gray-100 shadow-lg z-50 overflow-hidden"
              >
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMobileDropdownOpen(false);
                    }}
                    className={`
                      w-full flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors
                      ${
                        activeTab === tab.id
                          ? 'bg-[#00B894]/10 text-[#00B894]'
                          : 'text-[#636E72] hover:bg-gray-50'
                      }
                    `}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {renderTabContent()}
      </AnimatePresence>
    </div>
  );
}
