import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowUpRight, Edit2, Layers } from 'lucide-react';
import { CATEGORY_CONFIG } from '../data/initialData';
import { useFinance } from '../context/FinanceContext';
import { CategoryType } from '../types/finance';
import { CategoryIcon } from '../components/common/CategoryIcon';
import { BudgetModal } from '../components/budgets/BudgetModal';

export const CategoriesPage: React.FC = () => {
  const { transactions, categorySpendMap, budgets, userProfile, selectedMonth } =
    useFinance();

  const [modalCategory, setModalCategory] = useState<CategoryType | null>(null);

  const categories = Object.keys(CATEGORY_CONFIG) as CategoryType[];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
          Financial Categories
        </h1>
        <p className="text-xs text-[#929B96] mt-0.5">
          Taxonomy breakdown, transaction frequencies, and budget ceilings for {selectedMonth}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const config = CATEGORY_CONFIG[cat];
          const isIncome = config.isIncome;
          const totalSpent = categorySpendMap[cat] || 0;
          const txCount = transactions.filter(
            (t) => t.category === cat && t.date?.startsWith(selectedMonth)
          ).length;
          const budgetObj = budgets.find((b) => b.category === cat);
          const budget = budgetObj ? budgetObj.budgetAmount : 0;
          const pct = budget > 0 ? Math.round((totalSpent / budget) * 100) : 0;

          return (
            <div
              key={cat}
              className="p-5 rounded-2xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 shadow-sm flex flex-col justify-between group hover:border-[#20C997]/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CategoryIcon category={cat} size={20} withBackground />
                    <div>
                      <h3 className="text-sm font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900">
                        {config.label}
                      </h3>
                      <span className="text-[11px] text-[#929B96] font-mono">
                        {txCount} transactions logged
                      </span>
                    </div>
                  </div>

                  {!isIncome && (
                    <button
                      onClick={() => setModalCategory(cat)}
                      title="Adjust Category Budget"
                      className="p-1.5 text-[#929B96] hover:text-[#F4F7F5] rounded-lg hover:bg-[#151A18] transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="mt-4 p-3 rounded-xl bg-[#151A18]/70 border border-[#2A3430]/60 space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] text-[#929B96] uppercase font-mono">
                      {isIncome ? 'Total Inflow' : 'Total Outflow'}
                    </span>
                    <span
                      className={`font-mono font-bold text-base tabular-nums ${
                        isIncome ? 'text-[#20C997]' : 'text-[#F4F7F5]'
                      }`}
                    >
                      {userProfile.currency}
                      {totalSpent.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>

                  {!isIncome && budget > 0 && (
                    <>
                      <div className="flex items-center justify-between text-xs text-[#929B96] pt-1 border-t border-[#2A3430]/40">
                        <span>Monthly Target Cap:</span>
                        <span className="font-mono text-[#F4F7F5] font-medium">
                          {userProfile.currency}{budget.toLocaleString()}
                        </span>
                      </div>

                      <div className="pt-1">
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="text-[#929B96]">Allocation Used</span>
                          <span
                            className={`font-mono font-semibold ${
                              pct > 100
                                ? 'text-[#EF4444]'
                                : pct >= 80
                                ? 'text-[#F59E0B]'
                                : 'text-[#20C997]'
                            }`}
                          >
                            {pct}%
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-[#151A18] rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              pct > 100
                                ? 'bg-[#EF4444]'
                                : pct >= 80
                                ? 'bg-[#F59E0B]'
                                : 'bg-[#20C997]'
                            }`}
                            style={{ width: `${Math.min(100, pct)}%` }}
                          />
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#2A3430]/60 flex items-center justify-between text-xs">
                <span className="text-[11px] text-[#929B96]">
                  {isIncome ? 'Revenue stream' : 'Expense category'}
                </span>
                <NavLink
                  to={`/transactions`}
                  className="text-xs font-semibold text-[#20C997] hover:text-[#A8E6CF] flex items-center gap-1 transition-colors"
                >
                  <span>View Records</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </NavLink>
              </div>
            </div>
          );
        })}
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
