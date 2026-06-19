import React, { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiBell, FiMenu, FiHome, FiGrid, FiCheckSquare, FiCalendar, FiBarChart2, FiSettings } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
import NotificationPanel from './NotificationPanel';
import { TaskContext } from '../context/TaskContext';

export default function Navbar({ onMenuClick }) {
  const location = useLocation();
  const { notifications } = useContext(TaskContext);
  const [notifOpen, setNotifOpen] = useState(false);

  const isApp = location.pathname.startsWith('/dashboard');
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      <header className="sticky top-0 z-30 w-full glassmorphism border-b border-slate-200/50 dark:border-slate-800/80 py-4.5 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            {isApp && (
              <button
                type="button"
                onClick={onMenuClick}
                className="md:hidden p-2 rounded-xl text-slate-400 hover:text-text-custom hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
                aria-label="Open Sidebar Menu"
              >
                <FiMenu className="w-5 h-5" />
              </button>
            )}
            <Link to="/" className="flex items-center gap-2">
              <svg className="w-8 h-8 rounded-lg shadow-sm" viewBox="0 0 100 100" fill="none">
                <defs>
                  <linearGradient id="nav-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--primary)" />
                    <stop offset="100%" stopColor="var(--secondary)" />
                  </linearGradient>
                </defs>
                <rect width="100" height="100" rx="26" fill="url(#nav-logo-grad)" />
                <path d="M30 52 L43 65 L70 34" stroke="white" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-heading font-extrabold text-xl tracking-tight text-text-custom">TaskFlow</span>
            </Link>
          </div>

          {/* Links for Marketing Page */}
          {!isApp && (
            <nav className="hidden md:flex items-center gap-7">
              <Link to="/" className="text-sm font-bold text-slate-400 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors flex items-center gap-1">
                <FiHome className="w-4 h-4" /> Home
              </Link>
              <Link to="/dashboard" className="text-sm font-bold text-slate-400 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors flex items-center gap-1">
                <FiGrid className="w-4 h-4" /> Dashboard
              </Link>
              <Link to="/dashboard/tasks" className="text-sm font-bold text-slate-400 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors flex items-center gap-1">
                <FiCheckSquare className="w-4 h-4" /> Tasks
              </Link>
              <Link to="/dashboard/analytics" className="text-sm font-bold text-slate-400 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors flex items-center gap-1">
                <FiBarChart2 className="w-4 h-4" /> Analytics
              </Link>
              <Link to="/dashboard/calendar" className="text-sm font-bold text-slate-400 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors flex items-center gap-1">
                <FiCalendar className="w-4 h-4" /> Calendar
              </Link>
              <Link to="/dashboard/settings" className="text-sm font-bold text-slate-400 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors flex items-center gap-1">
                <FiSettings className="w-4 h-4" /> Settings
              </Link>
            </nav>
          )}

          {/* Controls */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            
            {/* Notification Bell */}
            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              className="relative p-2.5 rounded-xl bg-card-custom hover:bg-slate-100 dark:hover:bg-slate-800 text-text-custom border border-slate-200/60 dark:border-slate-800 cursor-pointer flex items-center justify-center shadow-xs transition-all duration-200 hover:scale-105"
              aria-label="Open Notifications Panel"
            >
              <FiBell className="w-5 h-5 text-slate-500 dark:text-slate-400" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-danger rounded-full ring-2 ring-card-custom animate-pulse" />
              )}
            </button>

            {!isApp && (
              <Link 
                to="/dashboard" 
                className="hidden sm:inline-flex px-5 py-2.5 rounded-xl bg-primary hover:bg-opacity-90 text-white font-bold text-xs shadow-md transition-all hover:scale-[1.02] cursor-pointer"
              >
                Get Started
              </Link>
            )}
          </div>
        </div>
      </header>
      
      <NotificationPanel isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
    </>
  );
}
