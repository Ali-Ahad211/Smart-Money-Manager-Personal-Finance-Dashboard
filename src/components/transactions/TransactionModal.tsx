import React, { useEffect, useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { CategoryType, PaymentMethodType, Transaction, TransactionType } from '../../types/finance';
import { Modal } from '../common/Modal';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingTransaction?: Transaction | null;
}

const CATEGORIES: CategoryType[] = [
  'Food',
  'Shopping',
  'Transport',
  'Education',
  'Bills',
  'Entertainment',
  'Healthcare',
  'Salary',
  'Freelance',
  'Other',
];

const PAYMENT_METHODS: PaymentMethodType[] = ['Card', 'Cash', 'Bank Transfer', 'Crypto', 'Other'];

export const TransactionModal: React.FC<TransactionModalProps> = ({
  isOpen,
  onClose,
  editingTransaction,
}) => {
  const { addTransaction, editTransaction, userProfile } = useFinance();

  const [type, setType] = useState<TransactionType>('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<CategoryType>('Food');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('Card');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingTransaction) {
      setType(editingTransaction.type);
      setTitle(editingTransaction.title);
      setAmount(editingTransaction.amount.toString());
      setCategory(editingTransaction.category);
      setDate(editingTransaction.date);
      setPaymentMethod(editingTransaction.paymentMethod);
      setDescription(editingTransaction.description || '');
    } else {
      setType('expense');
      setTitle('');
      setAmount('');
      setCategory('Food');
      setDate(new Date().toISOString().split('T')[0]);
      setPaymentMethod('Card');
      setDescription('');
    }
    setError('');
  }, [editingTransaction, isOpen]);

  // If user switches type to income, default category to Salary or Freelance
  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    if (newType === 'income') {
      if (category !== 'Salary' && category !== 'Freelance') {
        setCategory('Salary');
      }
    } else {
      if (category === 'Salary' || category === 'Freelance') {
        setCategory('Food');
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please provide a title or vendor description');
      return;
    }
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError('Please enter a valid amount greater than 0');
      return;
    }

    if (editingTransaction) {
      editTransaction(editingTransaction.id, {
        type,
        title: title.trim(),
        amount: parsedAmount,
        category,
        date,
        paymentMethod,
        description: description.trim(),
      });
    } else {
      addTransaction({
        type,
        title: title.trim(),
        amount: parsedAmount,
        category,
        date,
        paymentMethod,
        description: description.trim(),
      });
    }

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingTransaction ? 'Edit Transaction' : 'Record New Transaction'}
      description="Track cash flow accurately with categorised financial entries."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-[#EF4444]/15 border border-[#EF4444]/30 text-xs text-[#EF4444]">
            {error}
          </div>
        )}

        {/* Transaction Type Segmented Switch */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-[#151A18] dark:bg-[#151A18] light:bg-slate-100 rounded-xl border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200">
          <button
            type="button"
            onClick={() => handleTypeChange('expense')}
            className={`py-2 text-xs font-semibold rounded-lg transition-all ${
              type === 'expense'
                ? 'bg-[#EF4444] text-white shadow-sm'
                : 'text-[#929B96] hover:text-[#F4F7F5]'
            }`}
          >
            Expense (-)
          </button>
          <button
            type="button"
            onClick={() => handleTypeChange('income')}
            className={`py-2 text-xs font-semibold rounded-lg transition-all ${
              type === 'income'
                ? 'bg-[#20C997] text-[#101312] shadow-sm'
                : 'text-[#929B96] hover:text-[#F4F7F5]'
            }`}
          >
            Income (+)
          </button>
        </div>

        {/* Title */}
        <div>
          <label className="block text-xs font-medium text-[#929B96] mb-1.5">
            Transaction Name / Description *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Grocery Store, Client Invoice, Uber"
            className="w-full px-3.5 py-2 text-sm bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 placeholder-[#929B96]/60 focus:outline-none focus:border-[#20C997]"
          />
        </div>

        {/* Amount & Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#929B96] mb-1.5">
              Amount ({userProfile.currency}) *
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-mono text-[#929B96]">
                {userProfile.currency}
              </span>
              <input
                type="number"
                step="0.01"
                min="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full pl-8 pr-3.5 py-2 text-sm font-mono bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#929B96] mb-1.5">
              Date *
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
            />
          </div>
        </div>

        {/* Category & Payment Method */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#929B96] mb-1.5">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryType)}
              className="w-full px-3.5 py-2 text-sm bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-[#151A18] text-[#F4F7F5]">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#929B96] mb-1.5">
              Payment Method
            </label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as PaymentMethodType)}
              className="w-full px-3.5 py-2 text-sm bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
            >
              {PAYMENT_METHODS.map((method) => (
                <option key={method} value={method} className="bg-[#151A18] text-[#F4F7F5]">
                  {method}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Note / Description */}
        <div>
          <label className="block text-xs font-medium text-[#929B96] mb-1.5">
            Internal Note (Optional)
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Receipt #9021, reimbursement pending"
            className="w-full px-3.5 py-2 text-sm bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 placeholder-[#929B96]/60 focus:outline-none focus:border-[#20C997]"
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#2A3430] dark:border-[#2A3430] light:border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-[#929B96] hover:text-[#F4F7F5] dark:hover:text-[#F4F7F5] light:hover:text-slate-900 rounded-xl hover:bg-[#232C28] dark:hover:bg-[#232C28] light:hover:bg-slate-100 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-semibold text-[#101312] bg-[#20C997] hover:bg-[#A8E6CF] active:scale-[0.98] rounded-xl transition-all shadow-sm shadow-[#20C997]/20"
          >
            {editingTransaction ? 'Save Changes' : 'Confirm Transaction'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
