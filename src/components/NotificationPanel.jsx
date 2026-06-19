import React, { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TaskContext } from '../context/TaskContext';
import { FiX, FiCheck, FiBell, FiTrash2, FiAlertCircle, FiInfo } from 'react-icons/fi';

export default function NotificationPanel({ isOpen, onClose }) {
  const { notifications, markNotificationRead, clearAllNotifications } = useContext(TaskContext);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type) => {
    switch (type) {
      case 'due-today':
        return <FiAlertCircle className="w-5 h-5 text-warning" />;
      case 'overdue':
        return <FiAlertCircle className="w-5 h-5 text-danger" />;
      case 'success':
      case 'completion':
        return <FiCheck className="w-5 h-5 text-success" />;
      default:
        return <FiInfo className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950 z-40 cursor-pointer"
          />

          {/* Side Drawer panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="fixed top-0 right-0 h-screen w-full max-w-sm bg-card-custom border-l border-slate-200/50 dark:border-slate-800 z-50 flex flex-col shadow-2xl"
          >
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FiBell className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-lg text-text-custom">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {unreadCount} unread
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-slate-400 hover:text-text-custom p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {notifications.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-400/80 py-20">
                  <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-800 mb-3">
                    <FiBell className="w-6 h-6 text-slate-400" />
                  </div>
                  <p className="text-sm font-semibold text-text-custom">All caught up!</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-[200px]">
                    No new alerts or deadline alerts are active right now.
                  </p>
                </div>
              ) : (
                notifications.map(notif => (
                  <div
                    key={notif.id}
                    className={`p-4.5 rounded-2xl border flex gap-3 items-start transition-all relative ${
                      notif.read
                        ? 'bg-slate-50/50 dark:bg-slate-900/30 border-slate-100 dark:border-slate-900/60 opacity-60'
                        : 'bg-card-custom border-slate-200 dark:border-slate-800/80 shadow-xs'
                    }`}
                  >
                    <div className="mt-0.5">{getIcon(notif.type)}</div>
                    <div className="flex-1 min-w-0 pr-6">
                      <h4 className="text-xs font-extrabold text-text-custom uppercase tracking-wider">{notif.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        {notif.message}
                      </p>
                      <span className="text-[9px] text-slate-400/85 block mt-2">
                        {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    {!notif.read && (
                      <button
                        type="button"
                        onClick={() => markNotificationRead(notif.id)}
                        className="absolute top-4.5 right-4 text-slate-400 hover:text-success p-1 rounded-lg cursor-pointer"
                        title="Mark as read"
                      >
                        <FiCheck className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Clear All action */}
            {notifications.length > 0 && (
              <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20">
                <button
                  type="button"
                  onClick={clearAllNotifications}
                  className="w-full py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-danger hover:bg-danger/5 cursor-pointer flex items-center justify-center gap-2 transition-all"
                >
                  <FiTrash2 className="w-4 h-4" />
                  Clear all notifications
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
