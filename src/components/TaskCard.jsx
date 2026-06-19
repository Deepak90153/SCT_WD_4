import React, { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TaskContext } from '../context/TaskContext';
import { isDueToday, isOverdue } from '../utils/taskHelpers';
import { FiEdit2, FiTrash2, FiCopy, FiArchive, FiCalendar, FiCheck, FiChevronDown, FiChevronUp } from 'react-icons/fi';

const PRIORITY_STYLES = {
  High: 'bg-danger/10 text-danger border-danger/25',
  Medium: 'bg-warning/10 text-warning border-warning/25',
  Low: 'bg-secondary/10 text-secondary border-secondary/25'
};

const CATEGORY_STYLES = {
  Work: 'bg-primary/10 text-primary border-primary/20',
  Personal: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
  Study: 'bg-accent/10 text-accent border-accent/20',
  Health: 'bg-success/10 text-success border-success/20',
  Finance: 'bg-warning/10 text-warning border-warning/20'
};

const STATUS_STYLES = {
  Pending: 'bg-bg-muted border border-border-custom text-text-muted',
  'In Progress': 'bg-indigo-500/10 border border-indigo-500/20 text-primary',
  Completed: 'bg-success/10 border border-success/20 text-success'
};

export default function TaskCard({ task, onEdit }) {
  const { editTask, deleteTask, duplicateTask, archiveTask, toggleSubtask } = useContext(TaskContext);
  const [isActionsVisible, setIsActionsVisible] = useState(false);
  const [isSubtasksExpanded, setIsSubtasksExpanded] = useState(false);

  const isCompleted = task.status === 'Completed';

  // Subtasks calculus
  const subtasksList = task.subtasks || [];
  const totalSubtasks = subtasksList.length;
  const completedSubtasks = subtasksList.filter(s => s.completed).length;
  const subtaskProgressPercentage = totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0;

  // Compute deadline details
  const todayAlert = isDueToday(task.dueDate);
  const overdueAlert = isOverdue(task.dueDate, task.status);

  const getDeadlineBadge = () => {
    if (!task.dueDate) return null;

    let badgeColor = 'bg-bg-muted text-text-muted border border-border-custom';
    let text = task.dueDate;
    
    if (overdueAlert) {
      badgeColor = 'bg-danger/15 text-danger font-bold border border-danger/35 animate-pulse-subtle';
      text = `Overdue: ${task.dueDate}`;
    } else if (todayAlert) {
      badgeColor = 'bg-warning/15 text-warning font-bold border border-warning/35';
      text = `Due Today: ${task.dueTime || 'EOD'}`;
    } else {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];
      if (task.dueDate === tomorrowStr) {
        badgeColor = 'bg-primary/15 text-primary font-bold border border-primary/35';
        text = 'Due Tomorrow';
      }
    }

    return (
      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-semibold ${badgeColor}`}>
        <FiCalendar className="w-3.5 h-3.5" />
        <span>{text}</span>
      </div>
    );
  };

  const handleToggleComplete = () => {
    const nextStatus = isCompleted ? 'Pending' : 'Completed';
    editTask(task.id, { status: nextStatus });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className={`relative p-5 rounded-2xl border transition-all duration-200 ${
        isCompleted 
          ? 'bg-bg-muted/40 border-border-custom opacity-60 hover:opacity-85'
          : 'bg-card-custom border-border-custom shadow-xs hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700'
      }`}
      onMouseEnter={() => setIsActionsVisible(true)}
      onMouseLeave={() => setIsActionsVisible(false)}
    >
      {/* Urgency ribbon */}
      {!isCompleted && overdueAlert && (
        <span className="absolute left-0 top-6 w-1 h-8 rounded-r-md bg-danger animate-pulse" />
      )}
      {!isCompleted && todayAlert && (
        <span className="absolute left-0 top-6 w-1 h-8 rounded-r-md bg-warning" />
      )}

      {/* Main card grid */}
      <div className="flex gap-4.5 items-start">
        {/* Check trigger */}
        <button
          type="button"
          onClick={handleToggleComplete}
          className={`mt-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all duration-200 shrink-0 ${
            isCompleted
              ? 'bg-success border-success text-white scale-105 shadow-sm shadow-emerald-500/20'
              : 'border-border-custom hover:border-primary bg-transparent hover:bg-primary/5'
          }`}
          aria-label={isCompleted ? 'Mark task as pending' : 'Mark task as completed'}
        >
          {isCompleted && <FiCheck className="w-4.5 h-4.5" />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {/* Category */}
            <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider border ${CATEGORY_STYLES[task.category] || CATEGORY_STYLES.Work}`}>
              {task.category}
            </span>
            {/* Priority */}
            <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider border ${PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium}`}>
              {task.priority}
            </span>
            {/* Status Dropdown */}
            <select
              value={task.status}
              onChange={(e) => editTask(task.id, { status: e.target.value })}
              className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider border outline-none cursor-pointer ${STATUS_STYLES[task.status] || STATUS_STYLES.Pending}`}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Title */}
          <h3 className={`text-sm font-bold text-text-custom leading-snug break-words ${isCompleted ? 'line-through text-text-muted/60' : ''}`}>
            {task.title}
          </h3>

          {/* Description */}
          {task.description && (
            <p className="text-xs text-text-muted mt-1.5 leading-relaxed font-medium break-words">
              {task.description}
            </p>
          )}

          {/* Subtask completion indicator */}
          {totalSubtasks > 0 && (
            <div className="mt-3.5 flex flex-col gap-2">
              <div 
                className="flex items-center justify-between text-[10px] font-bold text-text-muted cursor-pointer select-none"
                onClick={() => setIsSubtasksExpanded(!isSubtasksExpanded)}
              >
                <div className="flex items-center gap-1">
                  <span>Checklist ({completedSubtasks}/{totalSubtasks})</span>
                </div>
                <div className="flex items-center gap-1.5 text-primary hover:text-accent">
                  <span className="font-semibold text-right">{subtaskProgressPercentage}%</span>
                  {isSubtasksExpanded ? <FiChevronUp className="w-3.5 h-3.5" /> : <FiChevronDown className="w-3.5 h-3.5" />}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-1.5 rounded-full bg-bg-muted border border-border-custom/50 overflow-hidden relative">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300 ease-out"
                  style={{ width: `${subtaskProgressPercentage}%` }}
                />
              </div>

              {/* Expandable subtask checklist */}
              <AnimatePresence>
                {isSubtasksExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden mt-1.5 flex flex-col gap-2.5 pl-1 border-l border-border-custom"
                  >
                    {subtasksList.map((subtask) => (
                      <div 
                        key={subtask.id} 
                        className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold select-none group"
                        onClick={() => toggleSubtask(task.id, subtask.id)}
                      >
                        <span className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
                          subtask.completed 
                            ? 'bg-success border-success text-white' 
                            : 'border-border-custom group-hover:border-primary bg-transparent'
                        }`}>
                          {subtask.completed && <FiCheck className="w-2.5 h-2.5" />}
                        </span>
                        <span className={`text-[11px] leading-tight ${subtask.completed ? 'line-through text-text-muted/60' : 'text-text-muted'}`}>
                          {subtask.text}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Footer actions */}
          <div className="flex items-center justify-between gap-3 mt-4 pt-3.5 border-t border-border-custom">
            {getDeadlineBadge()}

            {/* Micro-actions */}
            <div className={`flex items-center gap-1 transition-opacity duration-200 ${isActionsVisible ? 'opacity-100' : 'opacity-0 md:opacity-40'}`}>
              <button
                type="button"
                onClick={() => onEdit(task)}
                className="p-1.5 rounded-lg text-text-muted hover:text-primary hover:bg-bg-muted cursor-pointer"
                title="Edit Task"
              >
                <FiEdit2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => duplicateTask(task.id)}
                className="p-1.5 rounded-lg text-text-muted hover:text-secondary hover:bg-bg-muted cursor-pointer"
                title="Duplicate Task"
              >
                <FiCopy className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => archiveTask(task.id)}
                className="p-1.5 rounded-lg text-text-muted hover:text-accent hover:bg-bg-muted cursor-pointer"
                title="Archive Task"
              >
                <FiArchive className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => deleteTask(task.id)}
                className="p-1.5 rounded-lg text-text-muted hover:text-danger hover:bg-bg-muted cursor-pointer"
                title="Delete Task"
              >
                <FiTrash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
