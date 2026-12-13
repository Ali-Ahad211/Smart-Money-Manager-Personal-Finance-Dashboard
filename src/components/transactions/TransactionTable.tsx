import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Download,
  Edit2,
  Filter,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { CategoryType, Transaction, TransactionType } from '../../types/finance';
import { CategoryIcon } from '../common/CategoryIcon';
import { TransactionModal } from './TransactionModal';

interface TransactionTableProps {
  limit?: number;
  showFilters?: boolean;
  title?: string;
}

export const TransactionTable: React.FC<TransactionTableProps> = ({
  limit,
  showFilters = true,
  title = 'Transaction Records',
}) => {
  const {
    transactions,
    deleteTransaction,
    userProfile,
    searchQuery: globalSearchQuery,
    selectedMonth,
  } = useFinance();

  // Local filter states
  const [localSearch, setLocalSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | TransactionType>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [monthScopeFilter, setMonthScopeFilter] = useState<'current_month' | 'all'>('current_month');
  const [sortField, setSortField] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const effectiveSearch = localSearch || globalSearchQuery;

  // Filter and Sort Pipeline
  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Month scope filter
    if (monthScopeFilter === 'current_month') {
      result = result.filter((tx) => tx.date?.startsWith(selectedMonth));
    }

    // Type filter
    if (typeFilter !== 'all') {
      result = result.filter((tx) => tx.type === typeFilter);
    }

    // Category filter
    if (categoryFilter !== 'all') {
      result = result.filter((tx) => tx.category === categoryFilter);
    }

    // Search query filter (title, category, description, paymentMethod)
    if (effectiveSearch.trim()) {
      const q = effectiveSearch.toLowerCase().trim();
      result = result.filter(
        (tx) =>
          tx.title.toLowerCase().includes(q) ||
          tx.category.toLowerCase().includes(q) ||
          (tx.description && tx.description.toLowerCase().includes(q)) ||
          tx.paymentMethod.toLowerCase().includes(q)
      );
    }

    // Sorting
    result.sort((a, b) => {
      if (sortField === 'date') {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
      } else {
        return sortOrder === 'desc' ? b.amount - a.amount : a.amount - b.amount;
      }
    });

    if (limit) {
      return result.slice(0, limit);
    }

    return result;
  }, [
    transactions,
    monthScopeFilter,
    selectedMonth,
    typeFilter,
    categoryFilter,
    effectiveSearch,
    sortField,
    sortOrder,
    limit,
  ]);

  const handleEdit = (tx: Transaction) => {
    setEditingTx(tx);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteTransaction(id);
    setDeletingId(null);
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Date', 'Type', 'Title', 'Category', 'Amount', 'Payment Method', 'Description'];
    const rows = filteredTransactions.map((tx) => [
      tx.id,
      tx.date,
      tx.type,
      `"${tx.title.replace(/"/g, '""')}"`,
      tx.category,
      tx.amount,
      tx.paymentMethod,
      `"${(tx.description || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `smart_money_transactions_${selectedMonth}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const allCategories: CategoryType[] = [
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

  return (
    <div className="bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      {/* Table Header: Title + Primary Actions */}
      <div className="p-4 sm:p-5 border-b border-[#2A3430] dark:border-[#2A3430] light:border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
            {title}
          </h2>
          <p className="mt-0.5 text-xs text-[#929B96]">
            {filteredTransactions.length} matching transactions found
          </p>
        </div>

        {showFilters && (
          <div className="flex items-center gap-2.5">
            {/* Search Input */}
            <div className="relative w-48 sm:w-56">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#929B96]" />
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Search vendor, note..."
                className="w-full pl-8 pr-7 py-1.5 text-xs bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 placeholder-[#929B96]/60 focus:outline-none focus:border-[#20C997]"
              />
              {localSearch && (
                <button
                  onClick={() => setLocalSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-[#929B96] hover:text-[#F4F7F5]"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Export CSV */}
            <button
              onClick={handleExportCSV}
              title="Export CSV"
              className="p-1.5 text-[#929B96] hover:text-[#F4F7F5] rounded-xl border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 hover:bg-[#151A18] transition-colors"
            >
              <Download className="w-4 h-4" />
            </button>

            {/* Record New Button */}
            <button
              onClick={() => {
                setEditingTx(null);
                setIsModalOpen(true);
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#101312] bg-[#20C997] hover:bg-[#A8E6CF] rounded-xl transition-all shadow-sm shadow-[#20C997]/20 whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Record</span>
            </button>
          </div>
        )}
      </div>

      {/* Filter Toolbar (Clean Organized Tier 2) */}
      {showFilters && (
        <div className="px-4 py-3 bg-[#151A18]/60 dark:bg-[#151A18]/60 light:bg-slate-50/70 border-b border-[#2A3430] dark:border-[#2A3430] light:border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            {/* Type Segmented Filter */}
            <div className="flex items-center p-0.5 bg-[#1B221F] dark:bg-[#1B221F] light:bg-white rounded-lg border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200">
              <button
                onClick={() => setTypeFilter('all')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  typeFilter === 'all'
                    ? 'bg-[#232C28] dark:bg-[#232C28] light:bg-slate-100 text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 font-semibold shadow-xs'
                    : 'text-[#929B96] hover:text-[#F4F7F5]'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setTypeFilter('income')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  typeFilter === 'income'
                    ? 'bg-[#20C997]/20 text-[#20C997] font-semibold'
                    : 'text-[#929B96] hover:text-[#F4F7F5]'
                }`}
              >
                Income
              </button>
              <button
                onClick={() => setTypeFilter('expense')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  typeFilter === 'expense'
                    ? 'bg-[#EF4444]/20 text-[#EF4444] font-semibold'
                    : 'text-[#929B96] hover:text-[#F4F7F5]'
                }`}
              >
                Expense
              </button>
            </div>

            {/* Category Dropdown */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1 text-xs bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-lg text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 focus:outline-none focus:border-[#20C997]"
            >
              <option value="all">All Categories</option>
              {allCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* Month Scope */}
            <button
              onClick={() =>
                setMonthScopeFilter((prev) => (prev === 'current_month' ? 'all' : 'current_month'))
              }
              className={`px-3 py-1 text-xs font-medium rounded-lg border transition-colors ${
                monthScopeFilter === 'current_month'
                  ? 'border-[#20C997]/40 text-[#20C997] bg-[#20C997]/10'
                  : 'border-[#2A3430] text-[#929B96] hover:text-[#F4F7F5]'
              }`}
            >
              {monthScopeFilter === 'current_month' ? 'Active Month Only' : 'All Historical'}
            </button>
          </div>

          {/* Active Quick Counter */}
          <div className="text-[11px] text-[#929B96] font-mono">
            {filteredTransactions.length} of {transactions.length} records
          </div>
        </div>
      )}

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#2A3430] dark:border-[#2A3430] light:border-slate-100 text-[11px] font-mono uppercase tracking-wider text-[#929B96] bg-[#151A18]/30">
              <th className="py-3 px-4 font-semibold">Transaction Details</th>
              <th className="py-3 px-4 font-semibold">Category</th>
              <th
                onClick={() => {
                  if (sortField === 'date') {
                    setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'));
                  } else {
                    setSortField('date');
                    setSortOrder('desc');
                  }
                }}
                className="py-3 px-4 font-semibold cursor-pointer hover:text-[#F4F7F5]"
              >
                <div className="flex items-center gap-1">
                  <span>Date</span>
                  {sortField === 'date' &&
                    (sortOrder === 'desc' ? (
                      <ArrowDown className="w-3 h-3 text-[#20C997]" />
                    ) : (
                      <ArrowUp className="w-3 h-3 text-[#20C997]" />
                    ))}
                </div>
              </th>
              <th className="py-3 px-4 font-semibold hidden sm:table-cell">Method</th>
              <th
                onClick={() => {
                  if (sortField === 'amount') {
                    setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'));
                  } else {
                    setSortField('amount');
                    setSortOrder('desc');
                  }
                }}
                className="py-3 px-4 font-semibold text-right cursor-pointer hover:text-[#F4F7F5]"
              >
                <div className="flex items-center justify-end gap-1">
                  <span>Amount</span>
                  {sortField === 'amount' &&
                    (sortOrder === 'desc' ? (
                      <ArrowDown className="w-3 h-3 text-[#20C997]" />
                    ) : (
                      <ArrowUp className="w-3 h-3 text-[#20C997]" />
                    ))}
                </div>
              </th>
              <th className="py-3 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2A3430]/40 dark:divide-[#2A3430]/40 light:divide-slate-100 text-xs">
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center text-[#929B96]">
                  <div className="max-w-xs mx-auto space-y-3">
                    <p className="text-sm">No transactions match your criteria.</p>
                    <button
                      onClick={() => {
                        setEditingTx(null);
                        setIsModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#101312] bg-[#20C997] rounded-xl hover:bg-[#A8E6CF] transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add First Transaction
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              filteredTransactions.map((tx) => {
                const isIncome = tx.type === 'income';

                return (
                  <tr
                    key={tx.id}
                    className="group hover:bg-[#232C28]/40 dark:hover:bg-[#232C28]/40 light:hover:bg-slate-50 transition-colors"
                  >
                    {/* Name + Description */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                            isIncome
                              ? 'bg-[#20C997]/15 text-[#20C997]'
                              : 'bg-[#EF4444]/15 text-[#EF4444]'
                          }`}
                        >
                          {isIncome ? (
                            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                          ) : (
                            <ArrowDownRight className="w-3.5 h-3.5 stroke-[2.5]" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 truncate">
                            {tx.title}
                          </p>
                          {tx.description && (
                            <p className="text-[11px] text-[#929B96] truncate mt-0.5">
                              {tx.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-700 font-medium">
                        <CategoryIcon category={tx.category} size={15} />
                        <span>{tx.category}</span>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="py-3 px-4 font-mono text-[11px] text-[#929B96] whitespace-nowrap">
                      {tx.date}
                    </td>

                    {/* Method */}
                    <td className="py-3 px-4 text-[#929B96] whitespace-nowrap hidden sm:table-cell">
                      <span className="text-[11px] bg-[#151A18] px-2 py-0.5 rounded-md border border-[#2A3430]">
                        {tx.paymentMethod}
                      </span>
                    </td>

                    {/* Amount */}
                    <td
                      className={`py-3 px-4 text-right font-mono font-bold tabular-nums whitespace-nowrap ${
                        isIncome ? 'text-[#20C997]' : 'text-[#EF4444]'
                      }`}
                    >
                      {isIncome ? '+' : '-'}
                      {userProfile.currency}
                      {tx.amount.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleEdit(tx)}
                          title="Edit transaction"
                          className="p-1.5 text-[#929B96] hover:text-[#F4F7F5] rounded-lg hover:bg-[#151A18] transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeletingId(tx.id)}
                          title="Delete transaction"
                          className="p-1.5 text-[#929B96] hover:text-[#EF4444] rounded-lg hover:bg-[#151A18] transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Inline Delete Confirmation */}
                      {deletingId === tx.id && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
                          <div className="bg-[#1B221F] p-5 rounded-2xl border border-[#2A3430] max-w-xs w-full shadow-2xl text-left">
                            <h3 className="text-sm font-semibold text-[#F4F7F5]">
                              Delete Record?
                            </h3>
                            <p className="mt-1 text-xs text-[#929B96]">
                              Are you sure you want to remove &quot;{tx.title}&quot;? This calculation cannot be undone.
                            </p>
                            <div className="mt-4 flex items-center justify-end gap-2">
                              <button
                                onClick={() => setDeletingId(null)}
                                className="px-3 py-1.5 text-xs text-[#929B96] hover:text-[#F4F7F5] rounded-lg"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={() => handleDelete(tx.id)}
                                className="px-3 py-1.5 text-xs font-semibold text-white bg-[#EF4444] rounded-lg hover:bg-[#DC2626]"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Table Footer Ledger Summary */}
      {filteredTransactions.length > 0 && (
        <div className="px-4 py-3 bg-[#151A18]/50 border-t border-[#2A3430]/60 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#929B96]">
          <div className="flex items-center gap-4">
            <span>
              Total Inflow:{' '}
              <strong className="text-[#20C997]">
                +{userProfile.currency}
                {filteredTransactions
                  .filter((t) => t.type === 'income')
                  .reduce((sum, t) => sum + t.amount, 0)
                  .toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </strong>
            </span>
            <span>
              Total Outflow:{' '}
              <strong className="text-[#EF4444]">
                -{userProfile.currency}
                {filteredTransactions
                  .filter((t) => t.type === 'expense')
                  .reduce((sum, t) => sum + t.amount, 0)
                  .toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </strong>
            </span>
          </div>

          <div className="text-[11px]">
            Filtered View: {filteredTransactions.length} of {transactions.length} items
          </div>
        </div>
      )}

      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editingTransaction={editingTx}
      />
    </div>
  );
};
