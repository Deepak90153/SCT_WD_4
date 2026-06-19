import React from 'react';
import { motion } from 'framer-motion';

const COLOR_MAP = {
  primary: 'bg-primary/10 text-primary',
  secondary: 'bg-secondary/10 text-secondary',
  accent: 'bg-accent/10 text-accent',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  danger: 'bg-danger/10 text-danger'
};

export default function AnalyticsCard({ title, value, subtext, icon: Icon, trend, color = 'primary' }) {
  const getTrendClass = () => {
    if (trend === 'up') return 'text-success bg-success/10';
    if (trend === 'down') return 'text-danger bg-danger/10';
    return 'text-slate-400 bg-slate-100 dark:bg-slate-800';
  };

  const badgeClass = COLOR_MAP[color] || COLOR_MAP.primary;

  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)' }}
      transition={{ duration: 0.2 }}
      className="p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 shadow-xs flex items-center justify-between"
    >
      <div className="flex flex-col gap-0.5">
        <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
          {title}
        </span>
        <span className="text-3xl font-extrabold font-heading text-text-custom mt-1.5">
          {value}
        </span>
        {subtext && (
          <span className="text-xs text-slate-400 dark:text-slate-500 mt-2 flex items-center gap-1.5">
            {trend && (
              <span className={`px-1.5 py-0.5 rounded-md font-bold text-[9px] ${getTrendClass()}`}>
                {trend === 'up' ? '▲' : trend === 'down' ? '▼' : '●'}
              </span>
            )}
            {subtext}
          </span>
        )}
      </div>
      <div className={`p-4 rounded-xl flex items-center justify-center ${badgeClass}`}>
        <Icon className="w-6 h-6" />
      </div>
    </motion.div>
  );
}
