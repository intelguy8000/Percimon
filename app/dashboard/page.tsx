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
  ChevronDown,
  DollarSign,
  Flame,
  Rocket,
  ArrowRight,
  CheckCircle2,
  Calendar,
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

type TabId = 'resumen' | 'ventas' | 'comparativo' | 'analisis' | 'equipo' | 'implementacion';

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
  { id: 'implementacion', label: 'Implementación', icon: <Rocket size={16} /> },
];

// Implementation phases data
const implementationPhases = [
  {
    id: 'piloto',
    icon: '📋',
    title: 'PILOTO',
    weeks: 'Sem 1-4',
    color: '#74B9FF',
    items: [
      'Integración con sistema POS actual',
      'Dashboard MVP con KPIs principales',
      'Implementación en 1-2 tiendas piloto (El Tesoro + Laureles)',
      'Validación y ajuste de datos',
    ],
    objective: 'Validar extracción de datos y métricas base',
  },
  {
    id: 'experimentacion',
    icon: '🧪',
    title: 'EXPERIMENTACIÓN',
    weeks: 'Sem 5-8',
    color: '#A29BFE',
    items: [
      'Entrenamiento de modelo predictivo con datos reales',
      'Limón básico con preguntas frecuentes',
      'Integración P&G con contabilidad',
      'Conexión API clima para correlaciones',
    ],
    objective: 'Probar funcionalidades avanzadas',
  },
  {
    id: 'refinamiento',
    icon: '🔧',
    title: 'REFINAMIENTO',
    weeks: 'Sem 9-12',
    color: '#FDCB6E',
    items: [
      'Activación de sub-agentes especializados (🍊🍇🍓🥝)',
      'Versión móvil responsive',
      'Sistema de alertas automáticas',
      'Capacitación al equipo directivo',
    ],
    objective: 'Optimizar basado en feedback real',
  },
  {
    id: 'produccion',
    icon: '🎯',
    title: 'PRODUCCIÓN',
    weeks: 'Sem 13-16',
    color: '#00B894',
    items: [
      'Rollout a las 5 tiendas del piloto',
      'Reportes automáticos semanales',
      'KPIs personalizados por rol',
      'Go-live y soporte continuo',
    ],
    objective: 'Sistema 100% operativo',
  },
];

const whyThisApproach = [
  {
    icon: '🎯',
    title: 'Empezamos pequeño',
    description: 'Piloto con 1-2 tiendas para validar antes de escalar',
  },
  {
    icon: '📊',
    title: 'Medimos todo',
    description: 'Cada fase tiene métricas claras de éxito',
  },
  {
    icon: '🔄',
    title: 'Iteramos rápido',
    description: 'Ajustamos basado en feedback real del equipo',
  },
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
            {/* Heatmap - Full width */}
            <SalesHeatmap
              data={advancedData.heatmap.data}
              maxValue={advancedData.heatmap.maxValue}
              minValue={advancedData.heatmap.minValue}
            />

            {/* Temperature Correlation - Full width */}
            <TemperatureChart
              data={advancedData.temperature.data}
              correlation={advancedData.temperature.correlation}
              insight={advancedData.temperature.insight}
            />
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

      case 'implementacion':
        return (
          <motion.div
            key="implementacion"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#00B894] to-[#00CEC9] rounded-2xl p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <Rocket size={28} />
                <h2 className="text-2xl font-bold">Modelo de Implementación</h2>
              </div>
              <p className="text-white/90">
                Plan propuesto para llevar Percimon Analytics a producción
              </p>
            </div>

            {/* Timeline Visual */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2">
                {implementationPhases.map((phase, index) => (
                  <div key={phase.id} className="flex items-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex flex-col items-center"
                    >
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-2"
                        style={{ backgroundColor: `${phase.color}20` }}
                      >
                        {phase.icon}
                      </div>
                      <p className="text-sm font-bold text-[#2D3436]">{phase.title}</p>
                      <p className="text-xs text-[#636E72]">{phase.weeks}</p>
                    </motion.div>
                    {index < implementationPhases.length - 1 && (
                      <ArrowRight size={24} className="text-gray-300 mx-4 hidden md:block" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Phase Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {implementationPhases.map((phase, index) => (
                <motion.div
                  key={phase.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <div
                    className="px-6 py-4 flex items-center gap-3"
                    style={{ backgroundColor: `${phase.color}15` }}
                  >
                    <span className="text-2xl">{phase.icon}</span>
                    <div>
                      <h3 className="font-bold text-[#2D3436]">{phase.title}</h3>
                      <p className="text-xs text-[#636E72]">{phase.weeks}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-3 mb-4">
                      {phase.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 flex-shrink-0"
                            style={{ color: phase.color }}
                          />
                          <span className="text-sm text-[#2D3436]">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div
                      className="px-4 py-3 rounded-xl text-sm"
                      style={{ backgroundColor: `${phase.color}10`, color: phase.color }}
                    >
                      <span className="font-medium">Objetivo:</span> {phase.objective}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Why This Approach */}
            <div>
              <h3 className="text-lg font-bold text-[#2D3436] mb-4">¿Por qué este enfoque?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {whyThisApproach.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
                  >
                    <span className="text-3xl mb-3 block">{item.icon}</span>
                    <h4 className="font-bold text-[#2D3436] mb-1">{item.title}</h4>
                    <p className="text-sm text-[#636E72]">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Next Steps CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-[#00B894]/10 rounded-2xl border border-[#00B894]/20 p-6"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-[#2D3436] mb-3">¿Listos para comenzar?</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-[#2D3436]">
                      <Calendar size={16} className="text-[#00B894]" />
                      <span><strong>Paso 1:</strong> Reunión de diagnóstico técnico (esta semana)</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#2D3436]">
                      <FileText size={16} className="text-[#00B894]" />
                      <span><strong>Paso 2:</strong> Propuesta detallada con alcance y costos</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#2D3436]">
                      <Rocket size={16} className="text-[#00B894]" />
                      <span><strong>Paso 3:</strong> Kick-off del piloto</span>
                    </div>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-[#00B894] text-white rounded-xl font-medium hover:bg-[#00A085] transition-colors">
                  Agendar Reunión
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>

            {/* Footer */}
            <div className="text-center py-4">
              <p className="text-sm text-[#636E72] mb-1">
                Enfoque iterativo: medimos, aprendemos, mejoramos
              </p>
              <p className="text-xs text-[#B2BEC3]">
                Powered by <span className="text-[#00B894] font-medium">Loopera</span>
              </p>
            </div>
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
