import React, { useEffect, useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { SavingsGoal } from '../../types/finance';
import { Modal } from '../common/Modal';

interface SavingsGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingGoal?: SavingsGoal | null;
}

const PRESET_IMAGES = [
  {
    label: 'Laptop Desk',
    url: '/src/assets/images/goal_laptop_desk_1797162097277.jpg',
  },
  {
    label: 'Amalfi Travel',
    url: '/src/assets/images/goal_travel_vacation_1797162098245.jpg',
  },
  {
    label: 'Electric Car',
    url: '/src/assets/images/goal_electric_car_1797162097167.jpg',
  },
  {
    label: 'Emergency Vault',
    url: '/src/assets/images/goal_emergency_fund_1797162096482.jpg',
  },
];

export const SavingsGoalModal: React.FC<SavingsGoalModalProps> = ({
  isOpen,
  onClose,
  editingGoal,
}) => {
  const { addSavingsGoal, editSavingsGoal, userProfile } = useFinance();

  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [initialAmount, setInitialAmount] = useState('');
  const [targetDate, setTargetDate] = useState('2027-06-30');
  const [category, setCategory] = useState('Personal');
  const [imageUrl, setImageUrl] = useState(PRESET_IMAGES[0].url);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingGoal) {
      setTitle(editingGoal.title);
      setTargetAmount(editingGoal.targetAmount.toString());
      setInitialAmount(editingGoal.currentAmount.toString());
      setTargetDate(editingGoal.targetDate);
      setCategory(editingGoal.category);
      setImageUrl(editingGoal.imageUrl);
      setNote(editingGoal.note || '');
    } else {
      setTitle('');
      setTargetAmount('');
      setInitialAmount('0');
      setTargetDate('2027-06-30');
      setCategory('Personal');
      setImageUrl(PRESET_IMAGES[0].url);
      setNote('');
    }
    setError('');
  }, [editingGoal, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please provide a goal title');
      return;
    }
    const target = parseFloat(targetAmount);
    if (isNaN(target) || target <= 0) {
      setError('Target amount must be greater than 0');
      return;
    }
    const current = parseFloat(initialAmount) || 0;

    if (editingGoal) {
      editSavingsGoal(editingGoal.id, {
        title: title.trim(),
        targetAmount: target,
        currentAmount: current,
        targetDate,
        category,
        imageUrl,
        note: note.trim(),
      });
    } else {
      addSavingsGoal({
        title: title.trim(),
        targetAmount: target,
        initialAmount: current,
        targetDate,
        category,
        imageUrl,
        note: note.trim(),
      });
    }

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingGoal ? 'Edit Savings Goal' : 'Create Savings Goal'}
      description="Define milestone targets to build disciplined wealth accumulation."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-[#EF4444]/15 border border-[#EF4444]/30 text-xs text-[#EF4444]">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-[#929B96] mb-1.5">
            Goal Name *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Master's Tuition, House Downpayment"
            className="w-full px-3.5 py-2 text-sm bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 placeholder-[#929B96]/60 focus:outline-none focus:border-[#20C997]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#929B96] mb-1.5">
              Target Amount ({userProfile.currency}) *
            </label>
            <input
              type="number"
              step="10"
              min="10"
              required
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
              placeholder="e.g. 5000"
              className="w-full px-3.5 py-2 text-sm font-mono bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#929B96] mb-1.5">
              Current Saved ({userProfile.currency})
            </label>
            <input
              type="number"
              step="10"
              min="0"
              value={initialAmount}
              onChange={(e) => setInitialAmount(e.target.value)}
              placeholder="0"
              className="w-full px-3.5 py-2 text-sm font-mono bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#929B96] mb-1.5">
              Target Deadline *
            </label>
            <input
              type="date"
              required
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#929B96] mb-1.5">
              Category
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Technology, Travel, Safety"
              className="w-full px-3.5 py-2 text-sm bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
            />
          </div>
        </div>

        {/* Visual Preset Selector */}
        <div>
          <label className="block text-xs font-medium text-[#929B96] mb-2">
            Select Cover Imagery
          </label>
          <div className="grid grid-cols-4 gap-2">
            {PRESET_IMAGES.map((img) => (
              <button
                key={img.url}
                type="button"
                onClick={() => setImageUrl(img.url)}
                className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${
                  imageUrl === img.url
                    ? 'border-[#20C997] ring-2 ring-[#20C997]/30 scale-[1.02]'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={img.url}
                  alt={img.label}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-0 inset-x-0 p-1 text-[9px] bg-black/60 text-center text-white truncate">
                  {img.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#929B96] mb-1.5">
            Motivation Note
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Why is this goal important to you?"
            className="w-full px-3.5 py-2 text-sm bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 placeholder-[#929B96]/60 focus:outline-none focus:border-[#20C997]"
          />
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
            {editingGoal ? 'Save Goal' : 'Create Goal'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
