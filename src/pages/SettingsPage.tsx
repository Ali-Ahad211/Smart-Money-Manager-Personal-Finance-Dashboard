import React, { useState } from 'react';
import {
  Check,
  Download,
  Moon,
  RotateCcw,
  Save,
  ShieldCheck,
  Sun,
  User,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const CURRENCIES = [
  { symbol: '$', label: 'USD ($)' },
  { symbol: '€', label: 'EUR (€)' },
  { symbol: '£', label: 'GBP (£)' },
  { symbol: '¥', label: 'JPY (¥)' },
  { symbol: 'C$', label: 'CAD (C$)' },
  { symbol: 'A$', label: 'AUD (A$)' },
];

export const SettingsPage: React.FC = () => {
  const {
    userProfile,
    updateUserProfile,
    resetToSampleData,
    transactions,
    budgets,
    savingsGoals,
    theme,
    toggleTheme,
  } = useFinance();

  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [role, setRole] = useState(userProfile.role);
  const [currency, setCurrency] = useState(userProfile.currency);
  const [incomeGoal, setIncomeGoal] = useState(
    userProfile.monthlyIncomeGoal.toString()
  );
  const [expenseBudget, setExpenseBudget] = useState(
    userProfile.monthlyExpenseBudget.toString()
  );
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: name.trim(),
      email: email.trim(),
      role: role.trim(),
      currency,
      monthlyIncomeGoal: parseFloat(incomeGoal) || 8000,
      monthlyExpenseBudget: parseFloat(expenseBudget) || 3000,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleExportJSON = () => {
    const backupData = {
      userProfile,
      transactions,
      budgets,
      savingsGoals,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(backupData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `smart_money_backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    resetToSampleData();
    setName('Eleanor Vance');
    setEmail('aliammargaming@gmail.com');
    setRole('Product Strategist');
    setCurrency('$');
    setIncomeGoal('8500');
    setExpenseBudget('3300');
    setConfirmReset(false);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-bold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
          System & Account Settings
        </h1>
        <p className="text-xs text-[#929B96] mt-0.5">
          Configure profile details, global currency standard, and data retention policies
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-[#20C997]/15 border border-[#20C997]/30 flex items-center gap-2 text-xs text-[#20C997] font-medium">
          <ShieldCheck className="w-4 h-4" />
          <span>Profile configuration updated successfully.</span>
        </div>
      )}

      {/* Profile & Financial Preferences Form */}
      <form onSubmit={handleSave} className="p-6 rounded-2xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 shadow-sm space-y-5">
        <h2 className="text-base font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900">
          User Profile & Credentials
        </h2>

        <div className="flex items-center gap-4 pb-4 border-b border-[#2A3430]">
          <img
            src={userProfile.avatar}
            alt={userProfile.name}
            referrerPolicy="no-referrer"
            className="w-16 h-16 rounded-full object-cover border-2 border-[#20C997]/40 shadow-md"
          />
          <div>
            <p className="text-sm font-semibold text-[#F4F7F5]">{name}</p>
            <p className="text-xs text-[#929B96]">{email}</p>
            <span className="inline-block mt-1 text-[10px] font-mono uppercase tracking-wider text-[#20C997] bg-[#20C997]/10 px-2 py-0.5 rounded border border-[#20C997]/20">
              Verified Executive Account
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#929B96] mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#929B96] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#929B96] mb-1.5">
              Professional Role
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#929B96] mb-1.5">
              Primary Currency Standard
            </label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
            >
              {CURRENCIES.map((c) => (
                <option key={c.symbol} value={c.symbol} className="bg-[#151A18] text-[#F4F7F5]">
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#929B96] mb-1.5">
              Target Monthly Income Goal ({currency})
            </label>
            <input
              type="number"
              step="100"
              value={incomeGoal}
              onChange={(e) => setIncomeGoal(e.target.value)}
              className="w-full px-3.5 py-2 text-sm font-mono bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#929B96] mb-1.5">
              Overall Monthly Expense Budget ({currency})
            </label>
            <input
              type="number"
              step="100"
              value={expenseBudget}
              onChange={(e) => setExpenseBudget(e.target.value)}
              className="w-full px-3.5 py-2 text-sm font-mono bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
            />
          </div>
        </div>

        <div className="flex items-center justify-end pt-3">
          <button
            type="submit"
            className="flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-[#101312] bg-[#20C997] hover:bg-[#A8E6CF] active:scale-[0.98] rounded-xl transition-all shadow-sm shadow-[#20C997]/20"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Preferences</span>
          </button>
        </div>
      </form>

      {/* Visual Mode & Data Governance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Appearance Mode */}
        <div className="p-5 rounded-2xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900">
              Interface Appearance
            </h2>
            <p className="mt-1 text-xs text-[#929B96]">
              Switch between deep charcoal fintech dark mode and light theme
            </p>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (theme !== 'dark') toggleTheme();
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-medium transition-colors ${
                theme === 'dark'
                  ? 'border-[#20C997] bg-[#20C997]/15 text-[#20C997]'
                  : 'border-[#2A3430] text-[#929B96] hover:text-[#F4F7F5]'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>Fintech Dark</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (theme !== 'light') toggleTheme();
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-medium transition-colors ${
                theme === 'light'
                  ? 'border-[#20C997] bg-[#20C997]/15 text-[#20C997]'
                  : 'border-[#2A3430] text-[#929B96] hover:text-[#F4F7F5]'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Clean Light</span>
            </button>
          </div>
        </div>

        {/* Data Backup & Reset */}
        <div className="p-5 rounded-2xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900">
              Data Persistence & Reinitialization
            </h2>
            <p className="mt-1 text-xs text-[#929B96]">
              Local storage ledger storage with export capability
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportJSON}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F4F7F5] rounded-xl border border-[#2A3430] hover:bg-[#151A18] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON Backup</span>
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#EF4444] rounded-xl border border-[#EF4444]/30 hover:bg-[#EF4444]/10 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Demo Data</span>
              </button>
            ) : (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-2.5 py-1.5 text-xs font-semibold text-white bg-[#EF4444] rounded-lg hover:bg-[#DC2626]"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-1.5 text-xs text-[#929B96] hover:text-[#F4F7F5]"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
