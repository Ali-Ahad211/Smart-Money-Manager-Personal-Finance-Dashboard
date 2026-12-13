import React, { useState } from 'react';
import {
  Bell,
  Calendar,
  Menu,
  Moon,
  Plus,
  Search,
  Sun,
  User,
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { NotificationPanel } from './NotificationPanel';

interface NavbarProps {
  onToggleSidebar: () => void;
  onOpenAddTransaction: () => void;
  pageTitle: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onToggleSidebar,
  onOpenAddTransaction,
  pageTitle,
}) => {
  const {
    userProfile,
    notifications,
    selectedMonth,
    setSelectedMonth,
    availableMonths,
    searchQuery,
    setSearchQuery,
    theme,
    toggleTheme,
  } = useFinance();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const unreadNotifs = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 sm:px-6 bg-[#101312]/80 dark:bg-[#101312]/80 light:bg-white/80 backdrop-blur-md border-b border-[#2A3430] dark:border-[#2A3430] light:border-slate-200">
      {/* Left: Mobile Toggle + Page Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 text-[#929B96] hover:text-[#F4F7F5] dark:hover:text-[#F4F7F5] light:hover:text-slate-900 lg:hidden rounded-lg hover:bg-[#1B221F] dark:hover:bg-[#1B221F] light:hover:bg-slate-100 transition-colors"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-base sm:text-lg font-bold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight whitespace-nowrap">
            {pageTitle}
          </h1>
        </div>
      </div>

      {/* Middle: Universal Search Bar */}
      <div className="hidden md:flex items-center flex-1 max-w-xs mx-6">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#929B96]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search records, categories, vendors..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#151A18] dark:bg-[#151A18] light:bg-slate-100 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 placeholder-[#929B96] focus:outline-none focus:border-[#20C997] transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-[#929B96] hover:text-[#F4F7F5]"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Right: Date Selector, Notifications, Theme, Add CTA, User Avatar */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Month Selector with Custom Chevron */}
        <div className="relative flex items-center">
          <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#20C997] pointer-events-none" />
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="appearance-none pl-8 pr-7 py-1.5 text-xs bg-[#151A18] dark:bg-[#151A18] light:bg-slate-100 border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-xl text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 font-medium focus:outline-none focus:border-[#20C997] cursor-pointer"
          >
            {availableMonths.map((m) => (
              <option key={m.value} value={m.value} className="bg-[#151A18] text-[#F4F7F5]">
                {m.label}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#929B96] text-[10px]">
            ▼
          </span>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle dark/light theme"
          className="p-2 text-[#929B96] hover:text-[#F4F7F5] dark:hover:text-[#F4F7F5] light:hover:text-slate-900 rounded-xl hover:bg-[#1B221F] dark:hover:bg-[#1B221F] light:hover:bg-slate-100 transition-colors"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-[#F59E0B]" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setIsNotifOpen((prev) => !prev)}
            aria-label="Notifications"
            className="relative p-2 text-[#929B96] hover:text-[#F4F7F5] dark:hover:text-[#F4F7F5] light:hover:text-slate-900 rounded-xl hover:bg-[#1B221F] dark:hover:bg-[#1B221F] light:hover:bg-slate-100 transition-colors"
          >
            <Bell className="w-4 h-4 anim-bell" />
            {unreadNotifs > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#20C997] ring-2 ring-[#101312]" />
            )}
          </button>

          <NotificationPanel isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
        </div>

        {/* Primary CTA: Add Transaction */}
        <button
          onClick={onOpenAddTransaction}
          className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 text-xs font-semibold text-[#101312] bg-gradient-to-r from-[#20C997] to-[#A8E6CF] hover:brightness-105 active:scale-[0.98] rounded-xl shadow-sm shadow-[#20C997]/20 transition-all whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span className="hidden sm:inline">Add Entry</span>
        </button>

        {/* Avatar */}
        <div className="hidden sm:block pl-1">
          <img
            src={userProfile.avatar}
            alt={userProfile.name}
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-full object-cover border border-[#20C997]/40 ring-1 ring-[#20C997]/20"
          />
        </div>
      </div>
    </header>
  );
};
