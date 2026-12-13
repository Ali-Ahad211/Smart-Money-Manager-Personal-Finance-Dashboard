import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Flame,
  PieChart,
  Plus,
  ShieldCheck,
  TrendingDown,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { BudgetCard } from '../components/budgets/BudgetCard';
import { BudgetModal } from '../components/budgets/BudgetModal';
import { CategoryType } from '../types/finance';

export const BudgetsPage: React.FC = () => {
  const {
    budgets,
    categorySpendMap,
    currentMonthExpenses,
    totalMonthlyBudget,
    budgetUtilizationPercentage,
    selectedMonth,
    userProfile,
  } = useFinance();

  const [modalCategory, setModalCategory] = useState<CategoryType | null>(null);

  // Compute status counts
  let healthyCount = 0;
  let warningCount = 0;
  let exceededCount = 0;

  budgets.forEach((b) => {
    const spent = categorySpendMap[b.category] || 0;
    const pct = b.budgetAmount > 0 ? (spent / b.budgetAmount) * 100 : 0;
    if (pct > 100) exceededCount++;
    else if (pct >= 80) warningCount++;
    else healthyCount++;
  });

  const remainingTotal = Math.max(0, totalMonthlyBudget - currentMonthExpenses);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-bold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
          Monthly Budget Control
        </h1>
        <p className="text-xs text-[#929B96] mt-0.5">
          Real-time expense caps and threshold tracking for {selectedMonth}
        </p>
      </div>

      {/* Aggregate Budget Summary Card */}
      <div className="relative p-6 rounded-2xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 shadow-sm overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#929B96]">
                Aggregate Monthly Spend Limit
              </span>
              <span
                className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md ${
                  budgetUtilizationPercentage > 100
                    ? 'bg-[#EF4444]/15 text-[#EF4444]'
                    : budgetUtilizationPercentage >= 80
                    ? 'bg-[#F59E0B]/15 text-[#F59E0B]'
                    : 'bg-[#20C997]/15 text-[#20C997]'
                }`}
              >
                {budgetUtilizationPercentage}% Utilized
              </span>
            </div>

            <div className="flex items-baseline gap-2.5">
              <span className="text-3xl font-bold font-mono text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tabular-nums">
                {userProfile.currency}
                {currentMonthExpenses.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
              <span className="text-sm font-mono text-[#929B96]">
                of {userProfile.currency}{totalMonthlyBudget.toLocaleString()} limit
              </span>
            </div>

            <p className="text-xs text-[#929B96] pt-0.5">
              Available buffer:{' '}
              <strong className="text-[#20C997] font-mono font-medium">
                {userProfile.currency}{remainingTotal.toLocaleString()}
              </strong>{' '}
              until monthly cap
            </p>
          </div>

          {/* Status Metric Badges */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#20C997]/10 border border-[#20C997]/30 text-[#20C997]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <div>
                <span className="text-sm font-bold font-mono">{healthyCount}</span>
                <span className="text-[11px] block text-[#929B96]">Safe Limits</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B]">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <div>
                <span className="text-sm font-bold font-mono">{warningCount}</span>
                <span className="text-[11px] block text-[#929B96]">Near Limit</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 text-[#EF4444]">
              <Flame className="w-4 h-4 shrink-0" />
              <div>
                <span className="text-sm font-bold font-mono">{exceededCount}</span>
                <span className="text-[11px] block text-[#929B96]">Exceeded</span>
              </div>
            </div>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="mt-5 w-full h-3 bg-[#151A18] rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-700 rounded-full ${
              budgetUtilizationPercentage > 100
                ? 'bg-[#EF4444]'
                : budgetUtilizationPercentage >= 80
                ? 'bg-[#F59E0B]'
                : 'bg-gradient-to-r from-[#20C997] to-[#A8E6CF]'
            }`}
            style={{ width: `${Math.min(100, budgetUtilizationPercentage)}%` }}
          />
        </div>
      </div>

      {/* Category Budgets Grid */}
      <div>
        <h2 className="text-base font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight mb-4">
          Category Budgets ({budgets.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {budgets.map((b) => (
            <BudgetCard key={b.category} category={b.category} budgetAmount={b.budgetAmount} />
          ))}
        </div>
      </div>

      {modalCategory && (
        <BudgetModal
          isOpen={!!modalCategory}
          onClose={() => setModalCategory(null)}
          category={modalCategory}
          currentBudget={
            budgets.find((b) => b.category === modalCategory)?.budgetAmount || 0
          }
        />
      )}
    </div>
  );
};
