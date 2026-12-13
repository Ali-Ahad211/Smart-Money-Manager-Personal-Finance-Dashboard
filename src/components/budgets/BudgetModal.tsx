import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { CategoryType } from '../../types/finance';
import { Modal } from '../common/Modal';

interface BudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: CategoryType;
  currentBudget: number;
}

export const BudgetModal: React.FC<BudgetModalProps> = ({
  isOpen,
  onClose,
  category,
  currentBudget,
}) => {
  const { updateBudget, userProfile } = useFinance();
  const [amount, setAmount] = useState(currentBudget.toString());
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(amount);
    if (isNaN(parsed) || parsed < 0) {
      setError('Please provide a valid budget amount');
      return;
    }
    updateBudget(category, parsed);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Adjust Budget: ${category}`}
      description="Set a monthly expenditure ceiling to prevent overruns."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-[#EF4444]/15 border border-[#EF4444]/30 text-xs text-[#EF4444]">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-[#929B96] mb-1.5">
            Monthly Target Limit ({userProfile.currency})
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-mono text-[#929B96]">
              {userProfile.currency}
            </span>
            <input
              type="number"
              step="10"
              min="0"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 500"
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
            className="px-5 py-2 text-xs font-semibold text-[#101312] bg-[#20C997] hover:bg-[#A8E6CF] rounded-xl transition-all"
          >
            Update Budget
          </button>
        </div>
      </form>
    </Modal>
  );
};
