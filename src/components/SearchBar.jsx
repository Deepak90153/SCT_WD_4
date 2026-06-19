import React, { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { FiSearch, FiX } from 'react-icons/fi';

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useContext(TaskContext);

  return (
    <div className="relative w-full max-w-md">
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
        <FiSearch className="w-5 h-5" />
      </div>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search tasks..."
        className="w-full pl-10 pr-10 py-2 rounded-xl bg-card-custom text-text-custom border border-border-custom placeholder-text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm"
      />
      {searchQuery && (
        <button
          type="button"
          onClick={() => setSearchQuery('')}
          className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-text-muted hover:text-text-custom cursor-pointer"
          aria-label="Clear search"
        >
          <FiX className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
