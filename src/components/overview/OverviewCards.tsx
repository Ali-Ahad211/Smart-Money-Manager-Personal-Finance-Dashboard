import React, { useEffect, useRef } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Coins,
  Percent,
  PiggyBank,
  TrendingDown,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import gsap from 'gsap';
import { useFinance } from '../../context/FinanceContext';
import { CountUpNumber } from '../common/CountUpNumber';

export const OverviewCards: React.FC = () => {
  const {
    userProfile,
    totalBalance,
    monthlyIncome,
    monthlyExpenses,
    monthlySavings,
    balanceMetric,
    incomeMetric,
    expenseMetric,
    savingsMetric,
    totalMonthlyBudget,
  } = useFinance();

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const cards = containerRef.current.querySelectorAll('.metric-card');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 16, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power2.out',
        }
      );
    }
  }, []);

  const cardsData = [
    {
      id: 'card-balance',
      title: 'Total Balance',
      subtitle: 'Net Liquid Assets',
      amount: totalBalance,
      metric: balanceMetric,
      icon: Wallet,
      iconAnim: 'anim-float',
      accentColor: '#20C997',
      bgGlow: 'from-[#20C997]/10 to-transparent',
      sparkline: [40, 48, 52, 58, 64, 70, 78, 86, 92],
      type: 'balance',
    },
    {
      id: 'card-income',
      title: 'Monthly Income',
      subtitle: 'Total Cash Inflow',
      amount: monthlyIncome,
      metric: incomeMetric,
      icon: TrendingUp,
      iconAnim: 'anim-arrow-up',
      accentColor: '#A8E6CF',
      bgGlow: 'from-[#A8E6CF]/10 to-transparent',
      sparkline: [60, 62, 58, 70, 68, 75, 82, 85],
      type: 'income',
    },
    {
      id: 'card-expenses',
      title: 'Monthly Expenses',
      subtitle: `${totalMonthlyBudget > 0 ? Math.round((monthlyExpenses / totalMonthlyBudget) * 100) : 0}% of monthly limit`,
      amount: monthlyExpenses,
      metric: expenseMetric,
      icon: TrendingDown,
      iconAnim: 'anim-arrow-down',
      accentColor: '#EF4444',
      bgGlow: 'from-[#EF4444]/10 to-transparent',
      sparkline: [45, 52, 48, 55, 60, 58, 50, 44],
      type: 'expense',
    },
    {
      id: 'card-savings',
      title: 'Total Savings',
      subtitle: 'Retained Monthly Margin',
      amount: monthlySavings,
      metric: savingsMetric,
      icon: PiggyBank,
      iconAnim: 'anim-pulse-gentle',
      accentColor: '#F59E0B',
      bgGlow: 'from-[#F59E0B]/10 to-transparent',
      sparkline: [20, 28, 35, 42, 50, 58, 64, 72],
      type: 'savings',
    },
  ];

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    >
      {cardsData.map((card) => {
        const Icon = card.icon;
        const isTrendUp = card.metric.trend === 'up';
        const isTrendDown = card.metric.trend === 'down';

        const isGood =
          card.type === 'expense'
            ? isTrendDown
            : isTrendUp;

        return (
          <div
            key={card.id}
            className="metric-card relative group p-5 rounded-2xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 hover:border-[#20C997]/40 transition-all duration-300 shadow-sm flex flex-col justify-between overflow-hidden"
          >
            {/* Subtle glow on hover */}
            <div
              className={`absolute -right-8 -top-8 w-24 h-24 bg-gradient-to-br ${card.bgGlow} rounded-full blur-2xl opacity-60 group-hover:opacity-100 transition-opacity`}
            />

            <div>
              <div className="relative z-10 flex items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold text-[#929B96] dark:text-[#929B96] light:text-slate-500 uppercase tracking-wider">
                    {card.title}
                  </span>
                  <p className="text-[11px] text-[#929B96]/80 mt-0.5 font-medium">
                    {card.subtitle}
                  </p>
                </div>
                <div
                  className={`p-2 rounded-xl shrink-0 ${card.iconAnim}`}
                  style={{
                    backgroundColor: `${card.accentColor}18`,
                    color: card.accentColor,
                  }}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="relative z-10 mt-3.5">
                <div className="text-2xl font-bold font-mono text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
                  <CountUpNumber
                    value={card.amount}
                    prefix={userProfile.currency}
                    decimals={2}
                  />
                </div>
              </div>
            </div>

            {/* Bottom Row: Percentage Comparison & Sparkline */}
            <div className="relative z-10 mt-5 pt-3 border-t border-[#2A3430]/60 dark:border-[#2A3430]/60 light:border-slate-100 flex items-center justify-between text-xs gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  className={`inline-flex items-center gap-0.5 font-mono text-[11px] font-bold px-1.5 py-0.5 rounded-md ${
                    isGood
                      ? 'bg-[#20C997]/15 text-[#20C997]'
                      : card.metric.trend === 'neutral'
                      ? 'bg-[#929B96]/15 text-[#929B96]'
                      : 'bg-[#EF4444]/15 text-[#EF4444]'
                  }`}
                >
                  {isTrendUp ? (
                    <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                  ) : isTrendDown ? (
                    <ArrowDownRight className="w-3 h-3 stroke-[2.5]" />
                  ) : null}
                  {card.metric.percentageChange}%
                </span>
                <span className="text-[11px] text-[#929B96] whitespace-nowrap">
                  vs last month
                </span>
              </div>

              {/* Mini SVG Sparkline */}
              <div className="w-14 h-5 shrink-0">
                <svg
                  viewBox="0 0 80 20"
                  className="w-full h-full overflow-visible"
                  fill="none"
                >
                  <polyline
                    fill="none"
                    stroke={card.accentColor}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={card.sparkline
                      .map((val, idx) => `${idx * 11.4},${20 - (val / 100) * 18}`)
                      .join(' ')}
                  />
                </svg>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
