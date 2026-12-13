import React, { useState } from 'react';
import { Calendar, CheckCircle2, Edit2, Plus, Sparkles, Trash2 } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { SavingsGoal } from '../../types/finance';
import { AddMoneyModal } from './AddMoneyModal';
import { SavingsGoalModal } from './SavingsGoalModal';

interface SavingsGoalCardProps {
  goal: SavingsGoal;
}

export const SavingsGoalCard: React.FC<SavingsGoalCardProps> = ({ goal }) => {
  const { deleteSavingsGoal, userProfile } = useFinance();
  const [isAddMoneyOpen, setIsAddMoneyOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const percentage = Math.min(
    100,
    Math.round((goal.currentAmount / goal.targetAmount) * 100)
  );
  const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);
  const isCompleted = goal.currentAmount >= goal.targetAmount;

  // SVG Circular progress math
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <>
      <div className="relative group rounded-2xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 hover:border-[#20C997]/40 transition-all duration-300 shadow-sm overflow-hidden flex flex-col justify-between">
        {/* Goal Cover Image with Fallback Container & Gradient Scrim */}
        <div className="relative h-44 w-full bg-[#151A18] overflow-hidden">
          <img
            src={goal.imageUrl}
            alt={goal.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          {/* Gradient Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B221F] via-[#1B221F]/30 to-transparent" />

          {/* Top category label & actions */}
          <div className="absolute top-3 inset-x-3 flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-wide text-white bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
              {goal.category}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setIsEditOpen(true)}
                title="Edit Goal"
                className="p-1.5 rounded-lg bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/10 transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsDeleting(true)}
                title="Delete Goal"
                className="p-1.5 rounded-lg bg-black/60 hover:bg-[#EF4444] text-white backdrop-blur-md border border-white/10 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Clean Progress Badge on bottom of image */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <div className="flex items-center gap-2 bg-[#151A18]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#2A3430]">
              <div className="relative w-7 h-7 flex items-center justify-center">
                <svg className="w-7 h-7 -rotate-90">
                  <circle
                    cx="14"
                    cy="14"
                    r="11"
                    stroke="#2A3430"
                    strokeWidth="2.5"
                    fill="transparent"
                  />
                  <circle
                    cx="14"
                    cy="14"
                    r="11"
                    stroke="#20C997"
                    strokeWidth="2.5"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 11}
                    strokeDashoffset={2 * Math.PI * 11 * (1 - percentage / 100)}
                    strokeLinecap="round"
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <span className="absolute font-mono text-[9px] font-bold text-[#F4F7F5]">
                  {percentage}%
                </span>
              </div>
              <span className="text-xs font-semibold text-[#F4F7F5]">
                {percentage}% Funded
              </span>
            </div>

            <div className="bg-[#151A18]/90 backdrop-blur-md px-2.5 py-1.5 rounded-xl border border-[#2A3430] flex items-center gap-1.5 text-[11px] text-[#929B96]">
              <Calendar className="w-3 h-3 text-[#20C997]" />
              <span className="font-mono text-white/90">{goal.targetDate}</span>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight leading-snug">
                {goal.title}
              </h3>
              {isCompleted && (
                <span className="shrink-0 p-1 rounded-md bg-[#20C997]/15 text-[#20C997]">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
              )}
            </div>

            {goal.note && (
              <p className="mt-1 text-xs text-[#929B96] leading-relaxed line-clamp-2">
                {goal.note}
              </p>
            )}

            {/* Financial Metrics Strip */}
            <div className="mt-4 p-3 rounded-xl bg-[#151A18]/80 dark:bg-[#151A18]/80 light:bg-slate-50 border border-[#2A3430]/60 flex items-center justify-between text-xs">
              <div>
                <span className="text-[#929B96] text-[10px] uppercase font-mono block">Current Saved</span>
                <p className="font-mono font-bold text-base text-[#20C997] tabular-nums mt-0.5">
                  {userProfile.currency}
                  {goal.currentAmount.toLocaleString()}
                </p>
              </div>

              <div className="text-right">
                <span className="text-[#929B96] text-[10px] uppercase font-mono block">Target Amount</span>
                <p className="font-mono font-bold text-base text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tabular-nums mt-0.5">
                  {userProfile.currency}
                  {goal.targetAmount.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Progress Bar & Remaining */}
            <div className="mt-3">
              <div className="w-full h-2 bg-[#151A18] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#20C997] to-[#A8E6CF] rounded-full transition-all duration-700"
                  style={{ width: `${Math.min(100, percentage)}%` }}
                />
              </div>

              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="text-[#929B96]">
                  {remaining === 0 ? 'Goal Completed' : 'Outstanding Remaining:'}
                </span>
                <span className="font-mono font-bold text-[#F4F7F5]">
                  {userProfile.currency}{remaining.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Deposit Funds CTA */}
          <button
            onClick={() => setIsAddMoneyOpen(true)}
            className="mt-4 w-full flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold text-[#101312] bg-[#20C997] hover:bg-[#A8E6CF] active:scale-[0.98] rounded-xl transition-all shadow-sm shadow-[#20C997]/20"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Deposit to Goal</span>
          </button>
        </div>
      </div>

      <AddMoneyModal
        isOpen={isAddMoneyOpen}
        onClose={() => setIsAddMoneyOpen(false)}
        goal={goal}
      />

      <SavingsGoalModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        editingGoal={goal}
      />

      {/* Delete confirmation dialog */}
      {isDeleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-[#1B221F] p-5 rounded-2xl border border-[#2A3430] max-w-xs w-full shadow-2xl">
            <h3 className="text-sm font-semibold text-[#F4F7F5]">Delete Goal</h3>
            <p className="mt-1 text-xs text-[#929B96]">
              Are you sure you want to delete &quot;{goal.title}&quot;?
            </p>
            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsDeleting(false)}
                className="px-3 py-1.5 text-xs text-[#929B96] hover:text-[#F4F7F5] rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteSavingsGoal(goal.id);
                  setIsDeleting(false);
                }}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-[#EF4444] rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
