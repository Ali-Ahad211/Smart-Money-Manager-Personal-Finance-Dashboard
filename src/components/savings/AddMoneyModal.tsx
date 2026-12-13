import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { SavingsGoal } from '../../types/finance';
import { Modal } from '../common/Modal';

interface AddMoneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  goal: SavingsGoal | null;
}

export const AddMoneyModal: React.FC<AddMoneyModalProps> = ({ isOpen, onClose, goal }) => {
  const { contributeToGoal, userProfile } = useFinance();
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  if (!goal) return null;

  const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(amount);
    if (isNaN(parsed) || parsed <= 0) {
      setError('Please enter a valid deposit amount greater than 0');
      return;
    }
    contributeToGoal(goal.id, parsed);
    setAmount('');
    onClose();
  };

  const handleQuickAdd = (quickVal: number) => {
    setAmount(quickVal.toString());
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Deposit Funds: ${goal.title}`}
      description={`Currently saved: ${userProfile.currency}${goal.currentAmount.toLocaleString()} of ${userProfile.currency}${goal.targetAmount.toLocaleString()}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-[#EF4444]/15 border border-[#EF4444]/30 text-xs text-[#EF4444]">
            {error}
          </div>
        )}

        {/* Quick Amount Pills (Buttons) */}
        <div className="flex items-center gap-2">
          {[50, 100, 250, 500].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => handleQuickAdd(val)}
              className="px-3 py-1.5 text-xs font-mono font-medium rounded-lg bg-[#151A18] hover:bg-[#20C997]/20 border border-[#2A3430] hover:border-[#20C997]/50 text-[#F4F7F5] transition-colors"
            >
              +{userProfile.currency}
              {val}
            </button>
          ))}
          {remaining > 0 && (
            <button
              type="button"
              onClick={() => handleQuickAdd(remaining)}
              className="px-3 py-1.5 text-xs font-mono font-medium rounded-lg bg-[#20C997]/15 border border-[#20C997]/40 text-[#20C997] hover:bg-[#20C997]/30 transition-colors"
            >
              Finish Goal ({userProfile.currency}
              {remaining.toLocaleString()})
            </button>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-[#929B96] mb-1.5">
            Contribution Amount ({userProfile.currency}) *
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-mono text-[#929B96]">
              {userProfile.currency}
            </span>
            <input
              type="number"
              step="1"
              min="1"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 200"
              className="w-full pl-8 pr-3.5 py-2 text-sm font-mono bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#2A3430] dark:border-[#2A3430] light:border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-[#929B96] hover:text-[#F4F7F5] rounded-xl"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-semibold text-[#101312] bg-[#20C997] hover:bg-[#A8E6CF] rounded-xl transition-all shadow-sm shadow-[#20C997]/20"
          >
            Confirm Contribution
          </button>
        </div>
      </form>
    </Modal>
  );
};
