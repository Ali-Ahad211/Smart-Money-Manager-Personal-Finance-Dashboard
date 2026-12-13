import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  BarChart3,
  CheckSquare,
  Compass,
  CreditCard,
  Grid,
  Layers,
  LayoutDashboard,
  PieChart,
  PiggyBank,
  Receipt,
  Settings,
  Target,
  Wallet,
  X,
  Sparkles,
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { userProfile, totalBalance } = useFinance();

  const navItems = [
    {
      to: '/',
      label: 'Overview',
      icon: LayoutDashboard,
      animClass: 'hover:rotate-6',
    },
    {
      to: '/transactions',
      label: 'Transactions',
      icon: Receipt,
      animClass: 'hover:translate-y-[-2px]',
    },
    {
      to: '/budgets',
      label: 'Budgets',
      icon: PieChart,
      animClass: 'hover:scale-110',
    },
    {
      to: '/savings',
      label: 'Savings Goals',
      icon: PiggyBank,
      animClass: 'hover:scale-105',
    },
    {
      to: '/analytics',
      label: 'Analytics',
      icon: BarChart3,
      animClass: 'hover:translate-y-[-2px]',
    },
    {
      to: '/categories',
      label: 'Categories',
      icon: Layers,
      animClass: 'hover:rotate-12',
    },
    {
      to: '/settings',
      label: 'Settings',
      icon: Settings,
      animClass: 'hover:rotate-45',
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-[#151A18] dark:bg-[#151A18] light:bg-slate-50 border-r border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-[#2A3430] dark:border-[#2A3430] light:border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#20C997] to-[#A8E6CF] flex items-center justify-center text-[#101312] shadow-lg shadow-[#20C997]/20 anim-float">
              <Wallet className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-base font-bold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tracking-tight">
                SmartMoney
              </span>
              <span className="block text-[10px] uppercase font-mono tracking-wider text-[#20C997]">
                Fintech Pro
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#929B96] hover:text-[#F4F7F5] lg:hidden rounded-lg hover:bg-[#1B221F]"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 px-3 py-6 space-y-1.5 overflow-y-auto">
          <div className="px-3 pb-2 text-[11px] font-mono uppercase tracking-wider text-[#929B96]/70">
            Navigation
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => {
                  if (window.innerWidth < 1024) onClose();
                }}
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                    isActive
                      ? 'bg-[#20C997]/15 text-[#20C997] font-semibold shadow-sm shadow-[#20C997]/10'
                      : 'text-[#929B96] hover:text-[#F4F7F5] dark:hover:text-[#F4F7F5] light:hover:text-slate-900 hover:bg-[#1B221F] dark:hover:bg-[#1B221F] light:hover:bg-slate-200/60'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`w-4 h-4 transition-transform duration-200 ${item.animClass} ${
                        isActive ? 'text-[#20C997]' : 'text-[#929B96] group-hover:text-[#F4F7F5]'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                    {isActive && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#20C997] shadow-sm shadow-[#20C997]" />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Quick Balance Glance */}
        <div className="px-4 py-3 mx-3 mb-3 rounded-xl bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200">
          <div className="text-[11px] text-[#929B96] font-medium">Net Liquidity</div>
          <div className="mt-0.5 text-base font-bold font-mono text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 tabular-nums">
            {userProfile.currency}
            {totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[#20C997]">
            <Sparkles className="w-3 h-3 anim-pulse-gentle" />
            <span>Vault Synchronized</span>
          </div>
        </div>

        {/* User Profile Card */}
        <div className="p-3.5 border-t border-[#2A3430] dark:border-[#2A3430] light:border-slate-200">
          <NavLink
            to="/settings"
            onClick={() => {
              if (window.innerWidth < 1024) onClose();
            }}
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#1B221F] dark:hover:bg-[#1B221F] light:hover:bg-slate-200/60 transition-colors group"
          >
            <img
              src={userProfile.avatar}
              alt={userProfile.name}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-[#20C997]/30 group-hover:border-[#20C997] transition-colors shrink-0"
              onError={(e) => {
                // Fallback container
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900 truncate">
                {userProfile.name}
              </p>
              <p className="text-[11px] text-[#929B96] truncate">{userProfile.role}</p>
            </div>
          </NavLink>
        </div>
      </aside>
    </>
  );
};
