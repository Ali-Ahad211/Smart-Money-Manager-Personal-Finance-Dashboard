import React from 'react';
import {
  AlertTriangle,
  CheckCircle,
  Lightbulb,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

export const FinancialInsights: React.FC = () => {
  const { dynamicInsights } = useFinance();

  return (
    <div className="bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-[#20C997]/15 text-[#20C997]">
            <Zap className="w-4 h-4 anim-pulse-gentle" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
              Algorithmic Financial Insights
            </h2>
            <p className="text-[11px] text-[#929B96]">
              Real-time calculations derived from your ledger history
            </p>
          </div>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider text-[#20C997] bg-[#20C997]/10 px-2 py-0.5 rounded-md border border-[#20C997]/20">
          Live Data
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dynamicInsights.map((insight) => {
          const isPositive = insight.type === 'positive';
          const isWarning = insight.type === 'warning';
          const isTip = insight.type === 'tip';

          return (
            <div
              key={insight.id}
              className={`p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between ${
                isWarning
                  ? 'bg-[#EF4444]/5 border-[#EF4444]/25 hover:border-[#EF4444]/40'
                  : isPositive
                  ? 'bg-[#20C997]/5 border-[#20C997]/25 hover:border-[#20C997]/40'
                  : 'bg-[#151A18]/70 border-[#2A3430] hover:border-[#20C997]/30'
              }`}
            >
              <div>
                {/* Header row: Icon + Title + Metric */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`p-2 rounded-xl shrink-0 ${
                        isWarning
                          ? 'bg-[#EF4444]/15 text-[#EF4444]'
                          : isPositive
                          ? 'bg-[#20C997]/15 text-[#20C997]'
                          : 'bg-[#F59E0B]/15 text-[#F59E0B]'
                      }`}
                    >
                      {isWarning && <AlertTriangle className="w-4 h-4" />}
                      {isPositive && <CheckCircle className="w-4 h-4" />}
                      {isTip && <Lightbulb className="w-4 h-4" />}
                      {insight.type === 'neutral' && <Sparkles className="w-4 h-4" />}
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#929B96] block">
                        {isWarning
                          ? 'Caution Threshold'
                          : isPositive
                          ? 'Positive Signal'
                          : isTip
                          ? 'Actionable Advice'
                          : 'System Observation'}
                      </span>
                      <h3 className="text-sm font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 leading-snug">
                        {insight.title}
                      </h3>
                    </div>
                  </div>

                  {insight.metric && (
                    <span className="text-xs font-mono font-bold text-[#20C997] bg-[#20C997]/10 px-2.5 py-1 rounded-lg border border-[#20C997]/25 shrink-0 whitespace-nowrap">
                      {insight.metric}
                    </span>
                  )}
                </div>

                {/* Body Prose */}
                <p className="mt-3 text-xs text-[#929B96] leading-relaxed">
                  {insight.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
