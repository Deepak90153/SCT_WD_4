import React, { useContext, useState } from 'react';
import { TaskContext } from '../context/TaskContext';
import { FiChevronLeft, FiChevronRight, FiCalendar, FiClock, FiPlus, FiAlertCircle } from 'react-icons/fi';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Calendar() {
  const { tasks } = useContext(TaskContext);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  // Modal controllers
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const activeYear = currentDate.getFullYear();
  const activeMonth = currentDate.getMonth();

  const firstDay = new Date(activeYear, activeMonth, 1);
  const startDayIndex = firstDay.getDay(); // Sunday=0, Monday=1 etc.
  const daysInMonth = new Date(activeYear, activeMonth + 1, 0).getDate();

  // Create grid arrays
  const calendarCells = [];
  
  // Previous month padding
  for (let i = 0; i < startDayIndex; i++) {
    calendarCells.push(null);
  }
  
  // Actual month days
  for (let d = 1; d <= daysInMonth; d++) {
    calendarCells.push(new Date(activeYear, activeMonth, d));
  }

  // Next / Previous month navigators
  const handlePrevMonth = () => {
    setCurrentDate(new Date(activeYear, activeMonth - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(activeYear, activeMonth + 1, 1));
  };

  const getTasksForDate = (date) => {
    if (!date) return [];
    const dateStr = date.toISOString().split('T')[0];
    return tasks.filter(t => !t.archived && t.dueDate === dateStr);
  };

  const isToday = (date) => {
    if (!date) return false;
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isSameDay = (date1, date2) => {
    if (!date1 || !date2) return false;
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  };

  // Get selected day's tasks
  const selectedDateTasks = getTasksForDate(selectedDate);
  const selectedDateString = selectedDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  // Calculate upcoming deadlines (next 7 days, excluding completed)
  const upcomingDeadlines = tasks
    .filter(t => !t.archived && t.status !== 'Completed' && t.dueDate)
    .filter(t => {
      const tDate = new Date(t.dueDate);
      const today = new Date();
      today.setHours(0,0,0,0);
      const sevenDaysLater = new Date(today);
      sevenDaysLater.setDate(today.getDate() + 7);
      return tDate >= today && tDate <= sevenDaysLater;
    })
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 4);

  const handleEditTask = (task) => {
    setTaskToEdit(task);
    setIsFormOpen(true);
  };

  const handleQuickAddTask = () => {
    setTaskToEdit(null);
    setIsFormOpen(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Calendar Grid Section */}
      <div className="lg:col-span-3 p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 shadow-xs flex flex-col">
        {/* Header Controls */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <FiCalendar className="w-5 h-5 text-primary" />
            <h3 className="font-heading font-extrabold text-base md:text-lg text-text-custom">
              {currentDate.toLocaleString('default', { month: 'long' })} {activeYear}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-card-custom hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer"
              title="Previous Month"
            >
              <FiChevronLeft className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            </button>
            <button
              type="button"
              onClick={() => setCurrentDate(new Date())}
              className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-card-custom hover:bg-slate-50 dark:hover:bg-slate-900 text-xs font-bold text-slate-500 dark:text-slate-400 cursor-pointer"
            >
              Today
            </button>
            <button
              type="button"
              onClick={handleNextMonth}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-card-custom hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer"
              title="Next Month"
            >
              <FiChevronRight className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            </button>
          </div>
        </div>

        {/* Days of Week Row */}
        <div className="grid grid-cols-7 gap-1 text-center font-bold text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3.5">
          {DAYS_OF_WEEK.map(d => <div key={d}>{d}</div>)}
        </div>

        {/* Grid Cells */}
        <div className="grid grid-cols-7 gap-2 flex-1">
          {calendarCells.map((date, idx) => {
            const dateTasks = getTasksForDate(date);
            const isSel = isSameDay(date, selectedDate);
            const isTod = isToday(date);

            return (
              <div
                key={idx}
                onClick={() => date && setSelectedDate(date)}
                className={`min-h-[75px] md:min-h-[90px] p-2 rounded-xl border flex flex-col justify-between transition-all duration-200 ${
                  !date 
                    ? 'bg-slate-50/20 dark:bg-slate-900/5 border-transparent opacity-30 pointer-events-none' 
                    : 'bg-card-custom border-slate-200/50 dark:border-slate-800/80 cursor-pointer'
                } ${isSel ? 'ring-2 ring-primary border-transparent' : ''}`}
              >
                {/* Day Number */}
                <div className="flex justify-between items-center">
                  {date ? (
                    <span className={`text-xs font-extrabold flex items-center justify-center w-5.5 h-5.5 rounded-full ${
                      isTod 
                        ? 'bg-primary text-white' 
                        : 'text-text-custom'
                    }`}>
                      {date.getDate()}
                    </span>
                  ) : <span />}
                </div>

                {/* Dot task indicators */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {dateTasks.slice(0, 3).map((t) => {
                    const dotColors = {
                      High: 'bg-danger',
                      Medium: 'bg-warning',
                      Low: 'bg-secondary'
                    };
                    return (
                      <span
                        key={t.id}
                        className={`w-2 h-2 rounded-full ${dotColors[t.priority] || 'bg-slate-400'} ${t.status === 'Completed' ? 'opacity-40 line-through' : ''}`}
                        title={t.title}
                      />
                    );
                  })}
                  {dateTasks.length > 3 && (
                    <span className="text-[8px] font-bold text-slate-400 dark:text-slate-500">
                      +{dateTasks.length - 3}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Day Agenda Side Panel */}
      <div className="flex flex-col gap-6">
        {/* Day Agenda */}
        <div className="p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 shadow-xs flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex flex-col">
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                Daily Schedule
              </h4>
              <span className="text-xs font-extrabold text-text-custom mt-1 leading-tight">
                {selectedDateString}
              </span>
            </div>
            <button
              type="button"
              onClick={handleQuickAddTask}
              className="p-2.5 rounded-xl bg-primary/10 hover:bg-primary/15 text-primary cursor-pointer transition-colors"
              title="Add task for this date"
            >
              <FiPlus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto pr-1">
            {selectedDateTasks.length === 0 ? (
              <div className="text-center py-8 text-slate-400 dark:text-slate-500 flex flex-col items-center">
                <FiClock className="w-6 h-6 opacity-30 mb-2" />
                <p className="text-xs font-semibold">No tasks scheduled</p>
                <p className="text-[10px] text-slate-400/80 mt-0.5">Click the plus button to add tasks.</p>
              </div>
            ) : (
              selectedDateTasks.map(task => (
                <div 
                  key={task.id}
                  className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/30 hover:border-slate-200 dark:hover:border-slate-700/60 cursor-pointer flex justify-between items-center gap-2 group transition-all"
                  onClick={() => handleEditTask(task)}
                >
                  <div className="min-w-0">
                    <h5 className={`text-xs font-bold text-text-custom break-words truncate group-hover:text-primary ${task.status === 'Completed' ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}>
                      {task.title}
                    </h5>
                    <span className="text-[9px] text-slate-400 mt-1 block">
                      {task.dueTime ? `Due at ${task.dueTime}` : 'All Day'}
                    </span>
                  </div>
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    task.priority === 'High' ? 'bg-danger' : task.priority === 'Medium' ? 'bg-warning' : 'bg-secondary'
                  }`} />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Upcoming 7-day deadlines summary */}
        <div className="p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 shadow-xs flex flex-col gap-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
              <FiAlertCircle className="w-4 h-4 text-warning" />
              Upcoming deadlines
            </h4>
          </div>

          <div className="flex flex-col gap-3">
            {upcomingDeadlines.length === 0 ? (
              <div className="text-center py-6 text-slate-400 dark:text-slate-500 text-xs">
                No major deadlines in the next 7 days.
              </div>
            ) : (
              upcomingDeadlines.map(t => (
                <div key={t.id} className="flex flex-col p-3 rounded-xl bg-slate-50/30 dark:bg-slate-900/10 border border-slate-200/40 dark:border-slate-800/50">
                  <span className="text-[9px] font-bold text-danger dark:text-danger/90 uppercase tracking-wider">
                    Due: {t.dueDate}
                  </span>
                  <h5 className="text-xs font-extrabold text-text-custom mt-1 truncate">
                    {t.title}
                  </h5>
                  <span className="text-[9px] text-slate-400 mt-0.5">
                    Category: {t.category} | Priority: {t.priority}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Task Creation Modal */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        taskToEdit={taskToEdit}
      />
    </div>
  );
}
