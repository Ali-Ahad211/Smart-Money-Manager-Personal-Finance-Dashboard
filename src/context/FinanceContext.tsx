import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  INITIAL_BUDGETS,
  INITIAL_NOTIFICATIONS,
  INITIAL_SAVINGS_GOALS,
  INITIAL_TRANSACTIONS,
  INITIAL_USER,
} from '../data/initialData';
import {
  CategoryBudget,
  CategoryType,
  FinancialMetric,
  NotificationItem,
  SavingsGoal,
  Transaction,
  UserProfile,
} from '../types/finance';

interface FinanceInsight {
  id: string;
  type: 'positive' | 'warning' | 'neutral' | 'tip';
  title: string;
  description: string;
  metric?: string;
}

interface MonthlyTrendItem {
  month: string;
  monthName: string;
  income: number;
  expenses: number;
  savings: number;
}

interface WeeklySpendItem {
  week: string;
  amount: number;
}

interface FinanceContextType {
  transactions: Transaction[];
  budgets: CategoryBudget[];
  savingsGoals: SavingsGoal[];
  userProfile: UserProfile;
  notifications: NotificationItem[];
  selectedMonth: string;
  setSelectedMonth: (month: string) => void;
  availableMonths: { value: string; label: string }[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;

  // Actions
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  editTransaction: (id: string, tx: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  updateBudget: (category: CategoryType, budgetAmount: number) => void;
  addSavingsGoal: (goal: Omit<SavingsGoal, 'id' | 'currentAmount'> & { initialAmount?: number }) => void;
  editSavingsGoal: (id: string, goal: Partial<SavingsGoal>) => void;
  deleteSavingsGoal: (id: string) => void;
  contributeToGoal: (id: string, amount: number) => void;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  resetToSampleData: () => void;

  // Derived financial metrics
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  currentMonthIncome: number;
  currentMonthExpenses: number;
  monthlySavings: number;
  totalSavedInGoals: number;

  balanceMetric: FinancialMetric;
  incomeMetric: FinancialMetric;
  expenseMetric: FinancialMetric;
  savingsMetric: FinancialMetric;

  categorySpendMap: Record<CategoryType, number>;
  totalMonthlyBudget: number;
  budgetUtilizationPercentage: number;
  dynamicInsights: FinanceInsight[];
  monthlyTrends: MonthlyTrendItem[];
  weeklySpending: WeeklySpendItem[];
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

const STORAGE_KEYS = {
  TRANSACTIONS: 'smart_money_transactions_v1',
  BUDGETS: 'smart_money_budgets_v1',
  GOALS: 'smart_money_goals_v1',
  USER: 'smart_money_user_v1',
  NOTIFICATIONS: 'smart_money_notifications_v1',
  THEME: 'smart_money_theme_v1',
};

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Persistent States
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  const [budgets, setBudgets] = useState<CategoryBudget[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BUDGETS);
      return saved ? JSON.parse(saved) : INITIAL_BUDGETS;
    } catch {
      return INITIAL_BUDGETS;
    }
  });

  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.GOALS);
      return saved ? JSON.parse(saved) : INITIAL_SAVINGS_GOALS;
    } catch {
      return INITIAL_SAVINGS_GOALS;
    }
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : INITIAL_USER;
    } catch {
      return INITIAL_USER;
    }
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
      return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  });

  const [selectedMonth, setSelectedMonth] = useState<string>('2026-12');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Persist to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BUDGETS, JSON.stringify(budgets));
  }, [budgets]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(savingsGoals));
  }, [savingsGoals]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  // Available months extracted dynamically from transactions
  const availableMonths = useMemo(() => {
    const monthSet = new Set<string>();
    monthSet.add('2026-12');
    monthSet.add('2026-11');
    monthSet.add('2026-10');
    transactions.forEach((tx) => {
      if (tx.date) {
        monthSet.add(tx.date.substring(0, 7));
      }
    });
    const sorted = Array.from(monthSet).sort().reverse();
    return sorted.map((m) => {
      const [year, month] = m.split('-');
      const date = new Date(parseInt(year, 10), parseInt(month, 10) - 1, 1);
      const label = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      return { value: m, label };
    });
  }, [transactions]);

  // Actions
  const addTransaction = (tx: Omit<Transaction, 'id'>) => {
    const newTx: Transaction = {
      ...tx,
      id: `tx-${Date.now()}`,
    };
    setTransactions((prev) => [newTx, ...prev]);

    // Add notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: tx.type === 'income' ? 'Income Added' : 'Expense Logged',
      message: `${tx.title}: ${userProfile.currency}${tx.amount.toLocaleString()} in ${tx.category}`,
      type: tx.type === 'income' ? 'success' : 'info',
      timestamp: 'Just now',
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const editTransaction = (id: string, updated: Partial<Transaction>) => {
    setTransactions((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const updateBudget = (category: CategoryType, budgetAmount: number) => {
    setBudgets((prev) => {
      const exists = prev.some((b) => b.category === category);
      if (exists) {
        return prev.map((b) => (b.category === category ? { ...b, budgetAmount } : b));
      }
      return [...prev, { category, budgetAmount }];
    });
  };

  const addSavingsGoal = (
    goal: Omit<SavingsGoal, 'id' | 'currentAmount'> & { initialAmount?: number }
  ) => {
    const newGoal: SavingsGoal = {
      ...goal,
      id: `goal-${Date.now()}`,
      currentAmount: goal.initialAmount || 0,
    };
    setSavingsGoals((prev) => [...prev, newGoal]);

    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'New Savings Goal Created',
      message: `Started goal "${goal.title}" target ${userProfile.currency}${goal.targetAmount.toLocaleString()}`,
      type: 'success',
      timestamp: 'Just now',
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const editSavingsGoal = (id: string, updated: Partial<SavingsGoal>) => {
    setSavingsGoals((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const deleteSavingsGoal = (id: string) => {
    setSavingsGoals((prev) => prev.filter((item) => item.id !== id));
  };

  const contributeToGoal = (id: string, amount: number) => {
    setSavingsGoals((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newAmount = Math.min(item.targetAmount, item.currentAmount + amount);
          if (newAmount >= item.targetAmount && item.currentAmount < item.targetAmount) {
            // Trigger celebratory confetti when reaching target!
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 },
              colors: ['#20C997', '#A8E6CF', '#F59E0B', '#3B82F6'],
            });
          }
          return { ...item, currentAmount: newAmount };
        }
        return item;
      })
    );

    const goal = savingsGoals.find((g) => g.id === id);
    if (goal) {
      const newNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        title: 'Goal Contribution Saved',
        message: `Added ${userProfile.currency}${amount.toLocaleString()} to ${goal.title}`,
        type: 'success',
        timestamp: 'Just now',
        read: false,
      };
      setNotifications((prev) => [newNotif, ...prev]);
    }
  };

  const updateUserProfile = (profile: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...profile }));
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const resetToSampleData = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setBudgets(INITIAL_BUDGETS);
    setSavingsGoals(INITIAL_SAVINGS_GOALS);
    setUserProfile(INITIAL_USER);
    setNotifications(INITIAL_NOTIFICATIONS);
    setSelectedMonth('2026-12');
  };

  // Overall Financial Calculations
  const totalBalance = useMemo(() => {
    const totalInc = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExp = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return totalInc - totalExp;
  }, [transactions]);

  // Selected Month and Previous Month calculations
  const { currentMonthIncome, currentMonthExpenses, prevMonthIncome, prevMonthExpenses } =
    useMemo(() => {
      const [currYearStr, currMonthStr] = selectedMonth.split('-');
      const currYear = parseInt(currYearStr, 10);
      const currMonth = parseInt(currMonthStr, 10);

      // Determine previous month
      let prevYear = currYear;
      let prevMonth = currMonth - 1;
      if (prevMonth < 1) {
        prevMonth = 12;
        prevYear -= 1;
      }
      const prevMonthString = `${prevYear}-${String(prevMonth).padStart(2, '0')}`;

      let curInc = 0;
      let curExp = 0;
      let pInc = 0;
      let pExp = 0;

      transactions.forEach((tx) => {
        if (!tx.date) return;
        const txMonth = tx.date.substring(0, 7);
        if (txMonth === selectedMonth) {
          if (tx.type === 'income') curInc += tx.amount;
          else if (tx.type === 'expense') curExp += tx.amount;
        } else if (txMonth === prevMonthString) {
          if (tx.type === 'income') pInc += tx.amount;
          else if (tx.type === 'expense') pExp += tx.amount;
        }
      });

      return {
        currentMonthIncome: curInc,
        currentMonthExpenses: curExp,
        prevMonthIncome: pInc,
        prevMonthExpenses: pExp,
      };
    }, [transactions, selectedMonth]);

  const monthlySavings = currentMonthIncome - currentMonthExpenses;
  const prevMonthSavings = prevMonthIncome - prevMonthExpenses;

  const totalSavedInGoals = useMemo(() => {
    return savingsGoals.reduce((sum, g) => sum + g.currentAmount, 0);
  }, [savingsGoals]);

  // Percentage Calculations with safe divisor
  const calculateChange = (current: number, previous: number) => {
    if (previous === 0) {
      return { percentage: current > 0 ? 100 : 0, trend: (current > 0 ? 'up' : 'neutral') as 'up' | 'down' | 'neutral' };
    }
    const diff = current - previous;
    const pct = Math.round((diff / Math.abs(previous)) * 1000) / 10;
    return {
      percentage: Math.abs(pct),
      trend: (pct > 0 ? 'up' : pct < 0 ? 'down' : 'neutral') as 'up' | 'down' | 'neutral',
    };
  };

  const incomeMetric: FinancialMetric = useMemo(() => {
    const { percentage, trend } = calculateChange(currentMonthIncome, prevMonthIncome);
    return {
      amount: currentMonthIncome,
      percentageChange: percentage,
      trend,
      comparisonText: `${trend === 'up' ? '+' : trend === 'down' ? '-' : ''}${percentage}% vs last month`,
    };
  }, [currentMonthIncome, prevMonthIncome]);

  const expenseMetric: FinancialMetric = useMemo(() => {
    const { percentage, trend } = calculateChange(currentMonthExpenses, prevMonthExpenses);
    return {
      amount: currentMonthExpenses,
      percentageChange: percentage,
      trend,
      comparisonText: `${trend === 'up' ? '+' : trend === 'down' ? '-' : ''}${percentage}% vs last month`,
    };
  }, [currentMonthExpenses, prevMonthExpenses]);

  const savingsMetric: FinancialMetric = useMemo(() => {
    const { percentage, trend } = calculateChange(monthlySavings, prevMonthSavings);
    return {
      amount: monthlySavings,
      percentageChange: percentage,
      trend,
      comparisonText: `${trend === 'up' ? '+' : trend === 'down' ? '-' : ''}${percentage}% vs last month`,
    };
  }, [monthlySavings, prevMonthSavings]);

  const balanceMetric: FinancialMetric = useMemo(() => {
    // Total balance comparison
    const change = calculateChange(monthlySavings, prevMonthSavings);
    return {
      amount: totalBalance,
      percentageChange: change.percentage,
      trend: change.trend,
      comparisonText: `${change.trend === 'up' ? '+' : '-'}${change.percentage}% net growth`,
    };
  }, [totalBalance, monthlySavings, prevMonthSavings]);

  // Category Spend Map for current selected month
  const categorySpendMap = useMemo(() => {
    const map: Record<CategoryType, number> = {
      Food: 0,
      Shopping: 0,
      Transport: 0,
      Education: 0,
      Bills: 0,
      Entertainment: 0,
      Healthcare: 0,
      Salary: 0,
      Freelance: 0,
      Other: 0,
    };

    transactions.forEach((tx) => {
      if (tx.type === 'expense' && tx.date?.startsWith(selectedMonth)) {
        if (map[tx.category] !== undefined) {
          map[tx.category] += tx.amount;
        } else {
          map.Other += tx.amount;
        }
      }
    });

    return map;
  }, [transactions, selectedMonth]);

  const totalMonthlyBudget = useMemo(() => {
    return budgets.reduce((sum, b) => sum + b.budgetAmount, 0);
  }, [budgets]);

  const budgetUtilizationPercentage = useMemo(() => {
    if (totalMonthlyBudget === 0) return 0;
    return Math.min(100, Math.round((currentMonthExpenses / totalMonthlyBudget) * 100));
  }, [currentMonthExpenses, totalMonthlyBudget]);

  // Dynamic Insights based on actual data
  const dynamicInsights = useMemo(() => {
    const insights: FinanceInsight[] = [];

    // 1. Highest spending category
    let highestCat: CategoryType | null = null;
    let highestCatAmount = 0;
    (Object.keys(categorySpendMap) as CategoryType[]).forEach((cat) => {
      const amt = categorySpendMap[cat];
      if (amt > highestCatAmount) {
        highestCatAmount = amt;
        highestCat = cat;
      }
    });

    if (highestCat && highestCatAmount > 0) {
      const pctOfTotal = currentMonthExpenses > 0 ? Math.round((highestCatAmount / currentMonthExpenses) * 100) : 0;
      insights.push({
        id: 'ins-highest-spend',
        type: highestCatAmount > 500 ? 'warning' : 'neutral',
        title: `Top Outflow: ${highestCat}`,
        description: `Your highest spending category this month is ${highestCat}, accounting for ${pctOfTotal}% (${userProfile.currency}${highestCatAmount.toLocaleString()}) of all expenses.`,
        metric: `${pctOfTotal}% of total spend`,
      });
    }

    // 2. Budget utilization insight
    const util = budgetUtilizationPercentage;
    if (util > 90) {
      insights.push({
        id: 'ins-budget-util',
        type: 'warning',
        title: 'Budget Alert Threshold',
        description: `You have consumed ${util}% of your total monthly budget (${userProfile.currency}${currentMonthExpenses.toLocaleString()} / ${userProfile.currency}${totalMonthlyBudget.toLocaleString()}). Pace discretionary purchases.`,
        metric: `${util}% utilized`,
      });
    } else if (util > 0) {
      insights.push({
        id: 'ins-budget-util',
        type: 'positive',
        title: 'Budget On Track',
        description: `You have spent ${util}% of your allocated monthly budget. Your spend velocity is safely within the target boundary.`,
        metric: `${util}% utilized`,
      });
    }

    // 3. Savings trend insight
    if (monthlySavings > prevMonthSavings) {
      const diff = monthlySavings - prevMonthSavings;
      insights.push({
        id: 'ins-savings-growth',
        type: 'positive',
        title: 'Accelerated Savings',
        description: `Your net monthly savings increased by ${userProfile.currency}${Math.round(diff).toLocaleString()} compared to last month. Excellent retention!`,
        metric: `+${userProfile.currency}${Math.round(diff).toLocaleString()}`,
      });
    } else if (prevMonthSavings > 0 && monthlySavings < prevMonthSavings) {
      const diff = prevMonthSavings - monthlySavings;
      insights.push({
        id: 'ins-savings-dip',
        type: 'warning',
        title: 'Lower Monthly Savings',
        description: `Net savings are ${userProfile.currency}${Math.round(diff).toLocaleString()} lower than last month due to higher utility or discretionary charges.`,
        metric: `-${userProfile.currency}${Math.round(diff).toLocaleString()}`,
      });
    }

    // 4. Category budget overruns or warnings
    const exceededBudgets = budgets.filter((b) => {
      const spent = categorySpendMap[b.category] || 0;
      return spent > b.budgetAmount && b.budgetAmount > 0;
    });

    if (exceededBudgets.length > 0) {
      const names = exceededBudgets.map((b) => b.category).join(', ');
      insights.push({
        id: 'ins-budget-exceeded',
        type: 'warning',
        title: 'Category Overrun Detected',
        description: `Spending in ${names} has exceeded your monthly target. Consider reallocating unused buffer from other categories.`,
      });
    } else {
      insights.push({
        id: 'ins-budget-clean',
        type: 'tip',
        title: 'Smart Recommendation',
        description: `Automate transfer of your monthly net surplus into the 6-Month Emergency Vault to earn high-yield returns.`,
      });
    }

    return insights;
  }, [categorySpendMap, currentMonthExpenses, budgetUtilizationPercentage, userProfile.currency, totalMonthlyBudget, monthlySavings, prevMonthSavings, budgets]);

  // Monthly trends for Recharts (past 5-6 months)
  const monthlyTrends: MonthlyTrendItem[] = useMemo(() => {
    // Generate an array of the last 6 months
    const result: MonthlyTrendItem[] = [];
    const date = new Date(2026, 11, 1); // Dec 2026

    for (let i = 5; i >= 0; i--) {
      const d = new Date(date.getFullYear(), date.getMonth() - i, 1);
      const yearStr = d.getFullYear().toString();
      const monthStr = String(d.getMonth() + 1).padStart(2, '0');
      const key = `${yearStr}-${monthStr}`;
      const monthName = d.toLocaleDateString('en-US', { month: 'short' });

      let inc = 0;
      let exp = 0;

      transactions.forEach((tx) => {
        if (tx.date?.startsWith(key)) {
          if (tx.type === 'income') inc += tx.amount;
          else if (tx.type === 'expense') exp += tx.amount;
        }
      });

      // For older sample months where user hasn't added entries yet, provide reasonable historical projections
      if (inc === 0 && exp === 0) {
        if (i === 2) {
          inc = 7200;
          exp = 2850;
        } else if (i === 3) {
          inc = 6900;
          exp = 3100;
        } else if (i === 4) {
          inc = 6500;
          exp = 2900;
        } else if (i === 5) {
          inc = 6400;
          exp = 3200;
        }
      }

      result.push({
        month: key,
        monthName,
        income: inc,
        expenses: exp,
        savings: Math.max(0, inc - exp),
      });
    }

    return result;
  }, [transactions]);

  // Weekly spending breakdown for the selected month
  const weeklySpending: WeeklySpendItem[] = useMemo(() => {
    const weeks: Record<string, number> = {
      'Week 1 (1-7)': 0,
      'Week 2 (8-14)': 0,
      'Week 3 (15-21)': 0,
      'Week 4 (22-28)': 0,
      'Week 5 (29-31)': 0,
    };

    transactions.forEach((tx) => {
      if (tx.type === 'expense' && tx.date?.startsWith(selectedMonth)) {
        const day = parseInt(tx.date.split('-')[2], 10);
        if (day <= 7) weeks['Week 1 (1-7)'] += tx.amount;
        else if (day <= 14) weeks['Week 2 (8-14)'] += tx.amount;
        else if (day <= 21) weeks['Week 3 (15-21)'] += tx.amount;
        else if (day <= 28) weeks['Week 4 (22-28)'] += tx.amount;
        else weeks['Week 5 (29-31)'] += tx.amount;
      }
    });

    return Object.entries(weeks).map(([week, amount]) => ({
      week: week.split(' ')[0] + ' ' + week.split(' ')[1],
      amount,
    }));
  }, [transactions, selectedMonth]);

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        budgets,
        savingsGoals,
        userProfile,
        notifications,
        selectedMonth,
        setSelectedMonth,
        availableMonths,
        searchQuery,
        setSearchQuery,
        theme,
        toggleTheme,

        addTransaction,
        editTransaction,
        deleteTransaction,
        updateBudget,
        addSavingsGoal,
        editSavingsGoal,
        deleteSavingsGoal,
        contributeToGoal,
        updateUserProfile,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        resetToSampleData,

        totalBalance,
        monthlyIncome: currentMonthIncome,
        monthlyExpenses: currentMonthExpenses,
        currentMonthIncome,
        currentMonthExpenses,
        monthlySavings,
        totalSavedInGoals,

        balanceMetric,
        incomeMetric,
        expenseMetric,
        savingsMetric,

        categorySpendMap,
        totalMonthlyBudget,
        budgetUtilizationPercentage,
        dynamicInsights,
        monthlyTrends,
        weeklySpending,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
