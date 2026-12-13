import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CATEGORY_CONFIG } from '../../data/initialData';
import { useFinance } from '../../context/FinanceContext';
import { CategoryType } from '../../types/finance';

// Custom Fintech Tooltip
const CustomTooltip = ({ active, payload, label, prefix = '$' }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1B221F] border border-[#2A3430] p-3 rounded-xl shadow-xl text-xs space-y-1">
        {label && <p className="font-medium text-[#F4F7F5] pb-1 border-b border-[#2A3430]">{label}</p>}
        {payload.map((entry: any, index: number) => (
          <div key={`tooltip-${index}`} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-[#929B96]">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: entry.color || entry.fill }}
              />
              {entry.name}:
            </span>
            <span className="font-mono font-semibold text-[#F4F7F5] tabular-nums">
              {prefix}
              {Number(entry.value).toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const AnalyticsCharts: React.FC = () => {
  const {
    monthlyTrends,
    categorySpendMap,
    weeklySpending,
    userProfile,
    selectedMonth,
  } = useFinance();

  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number | null>(null);

  // Transform Category Spend Map for PieChart
  const categoryData = Object.entries(categorySpendMap)
    .filter(([_, amount]) => amount > 0)
    .map(([cat, amount]) => {
      const config = CATEGORY_CONFIG[cat as CategoryType] || CATEGORY_CONFIG.Other;
      return {
        name: cat,
        value: amount,
        color: config.color,
      };
    })
    .sort((a, b) => b.value - a.value);

  const totalExpensesThisMonth = categoryData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="space-y-6">
      {/* Top Row: Income vs Expenses & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Income vs Expenses Bar Chart (Span 2 cols on lg) */}
        <div className="lg:col-span-2 bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h2 className="text-sm font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
                Income vs Expenses Comparison
              </h2>
              <p className="text-xs text-[#929B96]">
                Multi-month cash flow trajectories and net margins
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="flex items-center gap-1.5 text-[#20C997]">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#20C997]" />
                Income
              </span>
              <span className="flex items-center gap-1.5 text-[#EF4444]">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#EF4444]" />
                Expenses
              </span>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyTrends}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <XAxis
                  dataKey="monthName"
                  stroke="#929B96"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: '#2A3430' }}
                />
                <YAxis
                  stroke="#929B96"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: '#2A3430' }}
                  tickFormatter={(val) => `${userProfile.currency}${val / 1000}k`}
                />
                <Tooltip content={<CustomTooltip prefix={userProfile.currency} />} />
                <Bar
                  dataKey="income"
                  name="Income"
                  fill="#20C997"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={32}
                />
                <Bar
                  dataKey="expenses"
                  name="Expenses"
                  fill="#EF4444"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown Donut */}
        <div className="bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
              Spending by Category
            </h2>
            <p className="text-xs text-[#929B96]">
              Distribution for {selectedMonth}
            </p>
          </div>

          <div className="relative h-56 w-full flex items-center justify-center my-2">
            {categoryData.length === 0 ? (
              <div className="text-xs text-[#929B96]">No expenses logged this month</div>
            ) : (
              <>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={85}
                      paddingAngle={3}
                      dataKey="value"
                      onMouseEnter={(_, index) => setActiveCategoryIndex(index)}
                      onMouseLeave={() => setActiveCategoryIndex(null)}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.color}
                          stroke="#1B221F"
                          strokeWidth={2}
                          className="cursor-pointer transition-opacity"
                          opacity={
                            activeCategoryIndex === null || activeCategoryIndex === index
                              ? 1
                              : 0.5
                          }
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip prefix={userProfile.currency} />} />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center label inside Donut */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[10px] text-[#929B96]">Total Outflow</span>
                  <span className="text-sm font-bold font-mono text-[#F4F7F5] tabular-nums">
                    {userProfile.currency}
                    {Math.round(totalExpensesThisMonth).toLocaleString()}
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Clean Legend list (No internal scrollbars) */}
          <div className="mt-2 space-y-2 pt-2 border-t border-[#2A3430]/60">
            {categoryData.slice(0, 4).map((item) => {
              const pct =
                totalExpensesThisMonth > 0
                  ? Math.round((item.value / totalExpensesThisMonth) * 100)
                  : 0;
              return (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 text-[#929B96] font-medium">
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{item.name}</span>
                    </span>
                    <span className="font-mono text-[#F4F7F5] font-semibold tabular-nums">
                      {pct}% · {userProfile.currency}{item.value.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full h-1 bg-[#151A18] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, backgroundColor: item.color }}
                    />
                  </div>
                </div>
              );
            })}
            {categoryData.length > 4 && (
              <p className="text-[11px] text-[#929B96] text-right font-mono pt-0.5">
                + {categoryData.length - 4} other categories
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: Weekly Spending Activity & Savings Trajectory */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Spending Activity */}
        <div className="bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
                Weekly Spending Velocity
              </h2>
              <p className="text-xs text-[#929B96]">
                Burn rate progression across current month
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={weeklySpending}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <XAxis
                  dataKey="week"
                  stroke="#929B96"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: '#2A3430' }}
                />
                <YAxis
                  stroke="#929B96"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: '#2A3430' }}
                  tickFormatter={(val) => `${userProfile.currency}${val}`}
                />
                <Tooltip content={<CustomTooltip prefix={userProfile.currency} />} />
                <Bar
                  dataKey="amount"
                  name="Expenditure"
                  fill="#F59E0B"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={36}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Savings Growth Area Chart */}
        <div className="bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
                Net Savings Growth
              </h2>
              <p className="text-xs text-[#929B96]">
                Cumulative monthly surplus retention
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={monthlyTrends}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#20C997" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#20C997" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="monthName"
                  stroke="#929B96"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: '#2A3430' }}
                />
                <YAxis
                  stroke="#929B96"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: '#2A3430' }}
                  tickFormatter={(val) => `${userProfile.currency}${val / 1000}k`}
                />
                <Tooltip content={<CustomTooltip prefix={userProfile.currency} />} />
                <Area
                  type="monotone"
                  dataKey="savings"
                  name="Net Savings"
                  stroke="#20C997"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#savingsGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
