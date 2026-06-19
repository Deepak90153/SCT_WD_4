import React, { useState, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import ThemeToggle from './ThemeToggle';
import NotificationPanel from './NotificationPanel';
import { TaskContext } from '../context/TaskContext';
import { FiMenu, FiBell } from 'react-icons/fi';

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const location = useLocation();
  const { notifications } = useContext(TaskContext);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return 'Overview';
    if (path === '/dashboard/tasks') return 'Tasks Workspace';
    if (path === '/dashboard/calendar') return 'Calendar Schedule';
    if (path === '/dashboard/analytics') return 'Productivity Metrics';
    if (path === '/dashboard/settings') return 'Platform Settings';
    return 'Workspace';
  };

  return (
    <div className="flex min-h-screen bg-background-custom text-text-custom">
      {/* Sidebar Navigation */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 md:pl-64">
        {/* Top App Header */}
        <header className="h-[73px] md:h-[81px] bg-card-custom/85 dark:bg-card-custom/60 border-b border-border-custom sticky top-0 z-30 flex items-center justify-between px-6 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 rounded-xl text-text-muted hover:text-text-custom hover:bg-bg-muted cursor-pointer transition-colors"
              aria-label="Open Sidebar Navigation"
            >
               <FiMenu className="w-5 h-5" />
            </button>
            <h1 className="font-heading font-extrabold text-base md:text-lg text-text-custom select-none">
              {getPageTitle()}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            
            {/* Notification trigger */}
            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              className="relative p-2.5 rounded-xl bg-card-custom hover:bg-bg-muted text-text-custom border border-border-custom cursor-pointer flex items-center justify-center shadow-xs transition-all hover:scale-105"
              aria-label="Toggle notifications center"
            >
              <FiBell className="w-5 h-5 text-text-muted" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-danger rounded-full ring-2 ring-card-custom animate-pulse" />
              )}
            </button>

            {/* Profile Tag */}
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center font-bold text-xs select-none">
              DB
            </div>
          </div>
        </header>

        {/* Content Body wrapper */}
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto flex flex-col">
          {children}
        </main>
      </div>

      <NotificationPanel isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  );
}
