import React from 'react';
import { Bell, Check, CheckCheck, Info, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({ isOpen, onClose }) => {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useFinance();

  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} aria-hidden="true" />
      <div className="absolute right-0 top-14 w-80 sm:w-96 bg-[#1B221F] dark:bg-[#1B221F] light:bg-white border border-[#2A3430] dark:border-[#2A3430] light:border-slate-200 rounded-2xl shadow-2xl z-50 overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-[#2A3430] dark:border-[#2A3430] light:border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900">Notifications</span>
            {unreadCount > 0 && (
              <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-[#20C997]/20 text-[#20C997]">
                {unreadCount} new
              </span>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllNotificationsAsRead}
              className="text-xs text-[#20C997] hover:text-[#A8E6CF] flex items-center gap-1 transition-colors"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>Mark all read</span>
            </button>
          )}
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-[#2A3430]/60 dark:divide-[#2A3430]/60 light:divide-slate-100">
          {notifications.length === 0 ? (
            <div className="p-6 text-center text-xs text-[#929B96]">No notifications yet.</div>
          ) : (
            notifications.map((item) => (
              <div
                key={item.id}
                onClick={() => markNotificationAsRead(item.id)}
                className={`p-3.5 flex gap-3 items-start transition-colors cursor-pointer hover:bg-[#232C28] dark:hover:bg-[#232C28] light:hover:bg-slate-50 ${
                  !item.read ? 'bg-[#20C997]/5' : ''
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {item.type === 'success' && <ShieldCheck className="w-4 h-4 text-[#20C997]" />}
                  {item.type === 'warning' && <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />}
                  {item.type === 'info' && <Info className="w-4 h-4 text-[#3B82F6]" />}
                  {item.type === 'alert' && <AlertTriangle className="w-4 h-4 text-[#EF4444]" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <p className={`text-xs font-medium truncate ${!item.read ? 'text-[#F4F7F5] dark:text-[#F4F7F5] light:text-slate-900' : 'text-[#929B96]'}`}>
                      {item.title}
                    </p>
                    <span className="text-[10px] text-[#929B96] shrink-0 font-mono">{item.timestamp}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#929B96] leading-relaxed line-clamp-2">
                    {item.message}
                  </p>
                </div>
                {!item.read && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#20C997] shrink-0 mt-1.5" />
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};
