import React, { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { FiFilter, FiTrendingUp } from 'react-icons/fi';

const CATEGORIES = ['All', 'Work', 'Personal', 'Study', 'Health', 'Finance'];
const PRIORITIES = ['All', 'High', 'Medium', 'Low'];
const STATUSES = ['All', 'Pending', 'In Progress', 'Completed'];
const DUE_DATES = ['All', 'Today', 'Tomorrow', 'Overdue', 'Upcoming'];
const SORT_OPTIONS = ['Newest', 'Oldest', 'High Priority', 'Low Priority', 'Due Soon'];

export default function FilterPanel() {
  const { filters, setFilters, sortBy, setSortBy } = useContext(TaskContext);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setFilters({ category: 'All', priority: 'All', status: 'All', dueDate: 'All' });
    setSortBy('Newest');
  };

  return (
    <div className="w-full flex flex-col gap-4 p-5 rounded-2xl bg-card-custom border border-border-custom shadow-xs">
      <div className="flex items-center justify-between border-b border-border-custom pb-3">
        <div className="flex items-center gap-2 text-text-custom font-bold text-sm">
          <FiFilter className="w-4.5 h-4.5 text-primary" />
          <span>Filters & sorting</span>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="text-xs font-semibold text-primary hover:text-accent cursor-pointer transition-colors duration-150"
        >
          Reset all
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {/* Category */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] uppercase font-bold tracking-widest text-text-muted">Category</label>
          <select
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="w-full mt-1.5 px-3 py-2 rounded-xl bg-bg-muted border border-border-custom text-xs font-semibold text-text-custom focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
          >
            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>

        {/* Priority */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] uppercase font-bold tracking-widest text-text-muted">Priority</label>
          <select
            value={filters.priority}
            onChange={(e) => handleFilterChange('priority', e.target.value)}
            className="w-full mt-1.5 px-3 py-2 rounded-xl bg-bg-muted border border-border-custom text-xs font-semibold text-text-custom focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
          >
            {PRIORITIES.map(pri => <option key={pri} value={pri}>{pri}</option>)}
          </select>
        </div>

        {/* Status */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] uppercase font-bold tracking-widest text-text-muted">Status</label>
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="w-full mt-1.5 px-3 py-2 rounded-xl bg-bg-muted border border-border-custom text-xs font-semibold text-text-custom focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
          >
            {STATUSES.map(stat => <option key={stat} value={stat}>{stat}</option>)}
          </select>
        </div>

        {/* Due Date */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] uppercase font-bold tracking-widest text-text-muted">Due Date</label>
          <select
            value={filters.dueDate}
            onChange={(e) => handleFilterChange('dueDate', e.target.value)}
            className="w-full mt-1.5 px-3 py-2 rounded-xl bg-bg-muted border border-border-custom text-xs font-semibold text-text-custom focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
          >
            {DUE_DATES.map(dateOption => <option key={dateOption} value={dateOption}>{dateOption}</option>)}
          </select>
        </div>

        {/* Sorting */}
        <div className="flex flex-col gap-1 col-span-2 sm:col-span-1 md:col-span-1">
          <label className="text-[10px] uppercase font-bold tracking-widest text-text-muted flex items-center gap-1">
            <FiTrendingUp className="w-3.5 h-3.5 text-secondary" />
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full mt-1.5 px-3 py-2 rounded-xl bg-bg-muted border border-border-custom text-xs font-semibold text-text-custom focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
          >
            {SORT_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
}
