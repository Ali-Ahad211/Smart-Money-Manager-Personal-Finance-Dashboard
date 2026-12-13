export type TransactionType = 'income' | 'expense';

export type CategoryType =
  | 'Food'
  | 'Shopping'
  | 'Transport'
  | 'Education'
  | 'Bills'
  | 'Entertainment'
  | 'Healthcare'
  | 'Salary'
  | 'Freelance'
  | 'Other';

export type PaymentMethodType = 'Card' | 'Cash' | 'Bank Transfer' | 'Crypto' | 'Other';

export interface Transaction {
  id: string;
  title: string;
  category: CategoryType;
  date: string; // YYYY-MM-DD
  amount: number;
  type: TransactionType;
  paymentMethod: PaymentMethodType;
  description?: string;
}

export interface CategoryBudget {
  category: CategoryType;
  budgetAmount: number;
}

export interface SavingsGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  category: string;
  imageUrl: string;
  note?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  avatar: string;
  currency: string;
  monthlyIncomeGoal: number;
  monthlyExpenseBudget: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'alert';
  timestamp: string;
  read: boolean;
}

export interface FinancialMetric {
  amount: number;
  percentageChange: number;
  trend: 'up' | 'down' | 'neutral';
  comparisonText: string;
}
