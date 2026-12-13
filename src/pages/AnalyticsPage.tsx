import React from 'react';
import { AnalyticsCharts } from '../components/analytics/AnalyticsCharts';
import { FinancialInsights } from '../components/insights/FinancialInsights';
import { useFinance } from '../context/FinanceContext';

export const AnalyticsPage: React.FC = () => {
  const { selectedMonth, userProfile, monthlyIncome, monthlyExpenses, monthlySavings } =
    useFinance();

  const savingsRate =
    monthlyIncome > 0 ? Math.round((monthlySavings / monthlyIncome) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-bold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
          Financial Intelligence & Analytics
        </h1>
        <p className="text-xs text-[#929B96] mt-0.5">
          Deep-dive quantitative analysis, retention rates, and spending velocity
        </p>
      </div>

      {/* Quick KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200">
          <span className="text-[11px] text-[#929B96]">Monthly Inflow</span>
          <p className="text-lg font-bold font-mono text-[#20C997] tabular-nums mt-0.5">
            {userProfile.currency}
            {monthlyIncome.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200">
          <span className="text-[11px] text-[#929B96]">Monthly Outflow</span>
          <p className="text-lg font-bold font-mono text-[#EF4444] tabular-nums mt-0.5">
            {userProfile.currency}
            {monthlyExpenses.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200">
          <span className="text-[11px] text-[#929B96]">Net Retained</span>
          <p className="text-lg font-bold font-mono text-[#A8E6CF] tabular-nums mt-0.5">
            {userProfile.currency}
            {monthlySavings.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200">
          <span className="text-[11px] text-[#929B96]">Savings Rate</span>
          <p className="text-lg font-bold font-mono text-[#20C997] tabular-nums mt-0.5">
            {savingsRate}%
          </p>
        </div>
      </div>

      {/* Analytics Charts Component */}
      <AnalyticsCharts />

      {/* Insights */}
      <FinancialInsights />
    </div>
  );
};
