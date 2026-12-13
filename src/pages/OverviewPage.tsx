import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  ArrowRight,
  PiggyBank,
  Plus,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { OverviewCards } from '../components/overview/OverviewCards';
import { FinancialInsights } from '../components/insights/FinancialInsights';
import { TransactionTable } from '../components/transactions/TransactionTable';
import { BudgetCard } from '../components/budgets/BudgetCard';
import { SavingsGoalCard } from '../components/savings/SavingsGoalCard';
import { TransactionModal } from '../components/transactions/TransactionModal';

export const OverviewPage: React.FC = () => {
  const {
    budgets,
    savingsGoals,
    selectedMonth,
    userProfile,
    budgetUtilizationPercentage,
    currentMonthExpenses,
    totalMonthlyBudget,
  } = useFinance();

  const [isAddTxOpen, setIsAddTxOpen] = useState(false);

  // Top 3 category budgets
  const featuredBudgets = budgets.slice(0, 3);
  // Top 2 savings goals
  const featuredGoals = savingsGoals.slice(0, 2);

  return (
    <div className="space-y-6">
      {/* 4 Summary Cards */}
      <OverviewCards />

      {/* Algorithmic Financial Insights */}
      <FinancialInsights />

      {/* Middle Split: Category Budgets Glance & Featured Savings Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Monthly Budget Health (Span 2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
                Budget Allocation Snapshot
              </h2>
              <p className="text-xs text-[#929B96]">
                Target limits for {selectedMonth}
              </p>
            </div>
            <NavLink
              to="/budgets"
              className="text-xs font-semibold text-[#20C997] hover:text-[#A8E6CF] flex items-center gap-1 transition-colors"
            >
              <span>Manage All Budgets</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </NavLink>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {featuredBudgets.map((b) => (
              <BudgetCard key={b.category} category={b.category} budgetAmount={b.budgetAmount} />
            ))}
          </div>
        </div>

        {/* Right: Savings Goal Spotlight */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
                Savings Spotlight
              </h2>
              <p className="text-xs text-[#929B96]">
                Top priority targets
              </p>
            </div>
            <NavLink
              to="/savings"
              className="text-xs font-semibold text-[#20C997] hover:text-[#A8E6CF] flex items-center gap-1 transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </NavLink>
          </div>

          {featuredGoals.length > 0 ? (
            <div className="space-y-4">
              <SavingsGoalCard goal={featuredGoals[0]} />
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-[#1B221F] border border-[#2A3430] text-center text-xs text-[#929B96]">
              No active goals found.
            </div>
          )}
        </div>
      </div>

      {/* Recent Transactions Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
              Recent Transactions
            </h2>
            <p className="text-xs text-[#929B96]">
              Real-time activity for the selected billing cycle
            </p>
          </div>
          <NavLink
            to="/transactions"
            className="text-xs font-semibold text-[#20C997] hover:text-[#A8E6CF] flex items-center gap-1 transition-colors"
          >
            <span>Full Ledger</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </NavLink>
        </div>

        <TransactionTable limit={6} showFilters={false} title="Latest Ledger Activity" />
      </div>

      <TransactionModal isOpen={isAddTxOpen} onClose={() => setIsAddTxOpen(false)} />
    </div>
  );
};
