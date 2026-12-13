import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Edit3, Flame } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { CategoryType } from '../../types/finance';
import { CategoryIcon } from '../common/CategoryIcon';
import { BudgetModal } from './BudgetModal';

interface BudgetCardProps {
  category: CategoryType;
  budgetAmount: number;
}

export const BudgetCard: React.FC<BudgetCardProps> = ({ category, budgetAmount }) => {
  const { categorySpendMap, userProfile } = useFinance();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const spent = categorySpendMap[category] || 0;
  const remaining = budgetAmount - spent;
  const percentage = budgetAmount > 0 ? Math.round((spent / budgetAmount) * 100) : 0;

  // Status computation
  let status: 'healthy' | 'warning' | 'exceeded' = 'healthy';
  let statusText = 'Budget Healthy';
  let barColor = 'bg-[#20C997]';
  let badgeColor = 'text-[#20C997]';

  if (percentage > 100) {
    status = 'exceeded';
    statusText = 'Limit Exceeded';
    barColor = 'bg-[#EF4444]';
    badgeColor = 'text-[#EF4444]';
  } else if (percentage >= 80) {
    status = 'warning';
    statusText = 'Near Capacity';
    barColor = 'bg-[#F59E0B]';
    badgeColor = 'text-[#F59E0B]';
  }

  return (
    <>
      <div className="relative group p-4 sm:p-5 rounded-2xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 hover:border-[#20C997]/40 transition-all duration-300 shadow-sm flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <CategoryIcon category={category} size={18} withBackground />
              <div>
                <h3 className="text-sm font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900">
                  {category}
                </h3>
                <span className={`text-[11px] font-medium flex items-center gap-1 mt-0.5 ${badgeColor}`}>
                  {status === 'healthy' && <CheckCircle2 className="w-3 h-3" />}
                  {status === 'warning' && <AlertCircle className="w-3 h-3" />}
                  {status === 'exceeded' && <Flame className="w-3 h-3" />}
                  {statusText}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              title="Edit Budget Limit"
              className="p-1.5 text-[#929B96] hover:text-[#F4F7F5] rounded-lg hover:bg-[#151A18] transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Amounts & Percentage */}
          <div className="mt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-bold font-mono text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tabular-nums">
                {userProfile.currency}
                {spent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className={`text-xs font-mono font-semibold ${badgeColor}`}>
                {percentage}% used
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#929B96] font-mono">
              of {userProfile.currency}{budgetAmount.toLocaleString()} monthly target
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mt-3 w-full h-2 bg-[#151A18] rounded-full overflow-hidden">
            <div
              className={`h-full ${barColor} transition-all duration-500 rounded-full`}
              style={{ width: `${Math.min(100, percentage)}%` }}
            />
          </div>
        </div>

        {/* Footer remaining notice */}
        <div className="mt-4 pt-3 border-t border-[#2A3430]/60 dark:border-[#2A3430]/60 light:border-slate-100 flex items-center justify-between text-xs">
          <span className="text-[#929B96]">
            {remaining >= 0 ? 'Remaining Buffer' : 'Overspent by'}
          </span>
          <span
            className={`font-mono font-bold tabular-nums ${
              remaining >= 0 ? 'text-[#20C997]' : 'text-[#EF4444]'
            }`}
          >
            {userProfile.currency}
            {Math.abs(remaining).toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
      </div>

      <BudgetModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        category={category}
        currentBudget={budgetAmount}
      />
    </>
  );
};
