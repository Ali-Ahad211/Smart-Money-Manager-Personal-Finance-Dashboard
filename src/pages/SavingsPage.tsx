import React, { useState } from 'react';
import {
  CheckCircle2,
  PiggyBank,
  Plus,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { SavingsGoalCard } from '../components/savings/SavingsGoalCard';
import { SavingsGoalModal } from '../components/savings/SavingsGoalModal';

export const SavingsPage: React.FC = () => {
  const { savingsGoals, userProfile, totalSavedInGoals } = useFinance();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const totalTarget = savingsGoals.reduce((sum, g) => sum + g.targetAmount, 0);
  const completedCount = savingsGoals.filter(
    (g) => g.currentAmount >= g.targetAmount
  ).length;
  const aggregatePercentage =
    totalTarget > 0 ? Math.round((totalSavedInGoals / totalTarget) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
            Savings Goals & Vaults
          </h1>
          <p className="text-xs text-[#929B96] mt-0.5">
            Structured wealth accumulation targets and milestone trackers
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#101312] bg-[#20C997] hover:bg-[#A8E6CF] active:scale-[0.98] rounded-xl transition-all shadow-sm shadow-[#20C997]/20 whitespace-nowrap"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Create New Goal</span>
        </button>
      </div>

      {/* Aggregate Savings Metric Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-xl bg-[#20C997]/15 text-[#20C997]">
            <PiggyBank className="w-6 h-6 anim-pulse-gentle" />
          </div>
          <div>
            <span className="text-xs text-[#929B96]">Total Saved in Goals</span>
            <p className="text-xl font-bold font-mono text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tabular-nums">
              {userProfile.currency}
              {totalSavedInGoals.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-xl bg-[#3B82F6]/15 text-[#3B82F6]">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-[#929B96]">Combined Target</span>
            <p className="text-xl font-bold font-mono text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tabular-nums">
              {userProfile.currency}
              {totalTarget.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-xl bg-[#F59E0B]/15 text-[#F59E0B]">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-[#929B96]">Overall Progress</span>
            <p className="text-xl font-bold font-mono text-[#20C997] tabular-nums">
              {aggregatePercentage}% ({completedCount} / {savingsGoals.length} completed)
            </p>
          </div>
        </div>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {savingsGoals.map((goal) => (
          <SavingsGoalCard key={goal.id} goal={goal} />
        ))}
      </div>

      <SavingsGoalModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
};
