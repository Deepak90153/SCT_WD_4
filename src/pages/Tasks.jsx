import React, { useContext, useState } from 'react';
import { TaskContext } from '../context/TaskContext';
import { FiPlus, FiInfo, FiTrash2, FiRotateCcw, FiList, FiGrid, FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';

const KANBAN_COLUMNS = [
  { id: 'Pending', title: 'Pending', colorClass: 'text-slate-500 bg-slate-100 dark:bg-slate-800/40 dark:text-slate-400' },
  { id: 'In Progress', title: 'In Progress', colorClass: 'text-indigo-650 bg-indigo-50 dark:bg-indigo-950/20 dark:text-indigo-400' },
  { id: 'Completed', title: 'Completed', colorClass: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400' }
];

export default function Tasks() {
  const { tasks, editTask, searchQuery, filters, sortBy, clearAllTasks, resetAllData } = useContext(TaskContext);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'kanban'
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  // 1. Filter Tasks
  const filteredTasks = tasks
    .filter(task => !task.archived)
    .filter(task => {
      const query = searchQuery.toLowerCase().trim();
      if (!query) return true;
      return (
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
      );
    })
    .filter(task => {
      if (filters.category === 'All') return true;
      return task.category === filters.category;
    })
    .filter(task => {
      if (filters.priority === 'All') return true;
      return task.priority === filters.priority;
    })
    .filter(task => {
      // If we are in Kanban view, we categorize by column status, so ignore status filter in card lookup but show status count in column
      if (viewMode === 'kanban') return true;
      if (filters.status === 'All') return true;
      return task.status === filters.status;
    })
    .filter(task => {
      if (filters.dueDate === 'All') return true;
      const todayStr = new Date().toISOString().split('T')[0];
      
      if (filters.dueDate === 'Today') {
        return task.dueDate === todayStr;
      }
      if (filters.dueDate === 'Tomorrow') {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowStr = tomorrow.toISOString().split('T')[0];
        return task.dueDate === tomorrowStr;
      }
      if (filters.dueDate === 'Overdue') {
        return task.dueDate && task.dueDate < todayStr && task.status !== 'Completed';
      }
      if (filters.dueDate === 'Upcoming') {
        return task.dueDate && task.dueDate > todayStr;
      }
      return true;
    });

  // 2. Sort Tasks
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'Newest') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
    if (sortBy === 'Oldest') {
      return new Date(a.createdAt) - new Date(b.createdAt);
    }
    if (sortBy === 'High Priority') {
      const priorityMap = { High: 3, Medium: 2, Low: 1 };
      return priorityMap[b.priority] - priorityMap[a.priority];
    }
    if (sortBy === 'Low Priority') {
      const priorityMap = { High: 3, Medium: 2, Low: 1 };
      return priorityMap[a.priority] - priorityMap[b.priority];
    }
    if (sortBy === 'Due Soon') {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      if (a.dueDate === b.dueDate) {
        return (a.dueTime || '23:59').localeCompare(b.dueTime || '23:59');
      }
      return a.dueDate.localeCompare(b.dueDate);
    }
    return 0;
  });

  const handleEditTask = (task) => {
    setTaskToEdit(task);
    setIsFormOpen(true);
  };

  const handleAddNewTask = () => {
    setTaskToEdit(null);
    setIsFormOpen(true);
  };

  const shiftStatus = (task, direction) => {
    const statusOrder = ['Pending', 'In Progress', 'Completed'];
    const currentIdx = statusOrder.indexOf(task.status);
    const nextIdx = currentIdx + direction;
    if (nextIdx >= 0 && nextIdx < statusOrder.length) {
      editTask(task.id, { status: statusOrder[nextIdx] });
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top Operations Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1 flex gap-3">
          <SearchBar />
          {/* View Toggle */}
          <div className="flex rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 font-bold text-xs select-none">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-all ${
                viewMode === 'list' 
                  ? 'bg-primary text-white shadow-xs' 
                  : 'text-slate-400 hover:text-text-custom'
              }`}
            >
              <FiList className="w-4 h-4" />
              <span className="hidden sm:inline">List</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-all ${
                viewMode === 'kanban' 
                  ? 'bg-primary text-white shadow-xs' 
                  : 'text-slate-400 hover:text-text-custom'
              }`}
            >
              <FiGrid className="w-4 h-4" />
              <span className="hidden sm:inline">Board</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-center">
          <button
            type="button"
            onClick={handleAddNewTask}
            className="px-5 py-2.5 rounded-xl bg-primary hover:bg-opacity-95 text-white text-xs font-extrabold shadow-md flex items-center gap-1.5 cursor-pointer transition-all hover:scale-[1.02]"
          >
            <FiPlus className="w-4 h-4" />
            <span>Create Task</span>
          </button>
          
          <button
            type="button"
            onClick={resetAllData}
            className="p-2.5 rounded-xl border border-border-custom bg-card-custom hover:bg-bg-muted text-text-muted hover:text-text-custom cursor-pointer transition-all shadow-2xs"
            title="Reset to Demo State"
          >
            <FiRotateCcw className="w-4.5 h-4.5" />
          </button>

          <button
            type="button"
            onClick={clearAllTasks}
            className="p-2.5 rounded-xl border border-border-custom bg-card-custom hover:bg-danger/5 text-text-muted hover:text-danger cursor-pointer transition-all shadow-2xs"
            title="Clear All Tasks"
          >
            <FiTrash2 className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* Filter panel options */}
      <FilterPanel />

      {/* Showing Result Stats */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
          <FiList className="w-4 h-4" />
          <span>Showing {sortedTasks.length} out of {tasks.filter(t=>!t.archived).length} active tasks</span>
        </div>
      </div>

      {/* Conditionally Render views */}
      {sortedTasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 shadow-3xs py-20">
          <div className="p-4.5 rounded-full bg-slate-50 dark:bg-slate-900/60 mb-4 text-slate-400">
            <FiInfo className="w-8 h-8" />
          </div>
          <h3 className="font-heading font-extrabold text-base text-text-custom">No tasks match your filters</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-[280px] leading-relaxed mx-auto font-medium">
            Try adjusting your categories, priority options, due dates, or reset your search queries to see more tasks.
          </p>
        </div>
      ) : viewMode === 'list' ? (
        /* LIST VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {sortedTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleEditTask}
            />
          ))}
        </div>
      ) : (
        /* KANBAN BOARD VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {KANBAN_COLUMNS.map(col => {
            const columnTasks = sortedTasks.filter(t => t.status === col.id);

            return (
              <div 
                key={col.id} 
                className="flex flex-col gap-4 p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-900/10 border border-slate-200/40 dark:border-slate-800/60 min-h-[500px]"
              >
                {/* Column Title */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/40 dark:border-slate-800/80">
                  <div className="flex items-center gap-2.5">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${col.colorClass}`}>
                      {col.title}
                    </span>
                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
                      {columnTasks.length}
                    </span>
                  </div>
                </div>

                {/* Column Cards */}
                <div className="flex flex-col gap-4.5 overflow-y-auto max-h-[70vh] pr-1">
                  {columnTasks.length === 0 ? (
                    <div className="text-center py-10 text-slate-400/80 text-xs font-medium">
                      No tasks in this stage.
                    </div>
                  ) : (
                    columnTasks.map(task => (
                      <div key={task.id} className="relative group/board">
                        <TaskCard
                          task={task}
                          onEdit={handleEditTask}
                        />
                        {/* Quick Kanban board slide shift overlays */}
                        <div className="absolute top-4.5 right-4.5 hidden group-hover/board:flex items-center gap-1 bg-card-custom dark:bg-slate-800 border border-slate-200/40 dark:border-slate-700 p-1 rounded-lg shadow-md z-10 transition-all scale-95 hover:scale-100">
                          {task.status !== 'Pending' && (
                            <button
                              type="button"
                              onClick={() => shiftStatus(task, -1)}
                              className="p-1 rounded text-slate-500 dark:text-slate-400 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                              title="Move back"
                            >
                              <FiArrowLeft className="w-3 h-3" />
                            </button>
                          )}
                          {task.status !== 'Completed' && (
                            <button
                              type="button"
                              onClick={() => shiftStatus(task, 1)}
                              className="p-1 rounded text-slate-500 dark:text-slate-400 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                              title="Move forward"
                            >
                              <FiArrowRight className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Form Modal */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        taskToEdit={taskToEdit}
      />
    </div>
  );
}
