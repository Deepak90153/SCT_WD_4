import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiGrid, FiCheckSquare, FiCalendar, FiBarChart2, FiSettings, FiX, FiActivity } from 'react-icons/fi';
import { TaskContext } from '../context/TaskContext';
import ProgressRing from './ProgressRing';
import { calculateProductivityScore } from '../utils/analyticsHelpers';

export default function Sidebar({ isOpen, onClose }) {
  const { tasks } = useContext(TaskContext);
  const score = calculateProductivityScore(tasks);

  const navLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: FiGrid, end: true },
    { to: '/dashboard/tasks', label: 'Tasks', icon: FiCheckSquare },
    { to: '/dashboard/calendar', label: 'Calendar', icon: FiCalendar },
    { to: '/dashboard/analytics', label: 'Analytics', icon: FiBarChart2 },
    { to: '/dashboard/settings', label: 'Settings', icon: FiSettings },
  ];

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-xs md:hidden cursor-pointer"
        />
      )}

      {/* Main Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-card-custom border-r border-border-custom z-50 flex flex-col justify-between transition-transform duration-300 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Branding Section */}
        <div className="p-6 border-b border-border-custom flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <svg className="w-8 h-8 rounded-lg shadow-sm" viewBox="0 0 100 100" fill="none">
              <defs>
                <linearGradient id="side-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--secondary)" />
                </linearGradient>
              </defs>
              <rect width="100" height="100" rx="26" fill="url(#side-logo-grad)" />
              <path d="M30 52 L43 65 L70 34" stroke="white" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-heading font-extrabold text-xl tracking-tight text-text-custom">TaskFlow</span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="md:hidden text-text-muted hover:text-text-custom p-1.5 rounded-lg hover:bg-bg-muted cursor-pointer"
            aria-label="Close Sidebar"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 py-6 px-4 overflow-y-auto flex flex-col gap-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-4.5 py-3 rounded-xl text-sm font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-text-muted hover:bg-bg-muted hover:text-text-custom'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Bottom Productivity Section */}
        <div className="p-6 border-t border-border-custom flex flex-col items-center">
          <div className="w-full p-4.5 rounded-2xl bg-bg-muted border border-border-custom flex flex-col items-center gap-3">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-text-muted flex items-center gap-1.5">
              <FiActivity className="w-3.5 h-3.5 text-secondary animate-pulse-subtle" />
              Productivity
            </h4>
            <ProgressRing percentage={score} size={110} strokeWidth={8} />
            <p className="text-[10px] text-text-muted text-center font-medium mt-1 leading-normal">
              Organize Smarter.<br />Achieve Faster.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
