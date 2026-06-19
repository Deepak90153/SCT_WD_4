import React, { createContext, useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { isDueToday, isOverdue } from '../utils/taskHelpers';

export const TaskContext = createContext();

// Dynamic date offsets for mock data
const getDateOffset = (offsetDays) => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().split('T')[0];
};

const getTimestampOffset = (offsetDays) => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString();
};

const initialDemoTasks = [
  {
    id: 'demo-task-1',
    title: 'Design TaskFlow Brand Identity',
    description: 'Create high-fidelity SVGs, logo guidelines, and custom color variables for the design system.',
    category: 'Work',
    priority: 'High',
    dueDate: getDateOffset(0), // Today
    dueTime: '10:00',
    status: 'Completed',
    createdAt: getTimestampOffset(-3),
    completedAt: getTimestampOffset(0),
    archived: false,
    subtasks: [
      { id: 'sub-1-1', text: 'Define standard brand typography', completed: true },
      { id: 'sub-1-2', text: 'Select harmonious light/dark color variables', completed: true },
      { id: 'sub-1-3', text: 'Draft high-fidelity SVG icon sets', completed: true }
    ]
  },
  {
    id: 'demo-task-2',
    title: 'Implement Framer Motion Animations',
    description: 'Integrate smooth sidebar sliding, card transitions, and custom dashboard loading indicators.',
    category: 'Work',
    priority: 'High',
    dueDate: getDateOffset(0), // Today
    dueTime: '15:30',
    status: 'In Progress',
    createdAt: getTimestampOffset(-2),
    completedAt: null,
    archived: false,
    subtasks: [
      { id: 'sub-2-1', text: 'Create sliding collapsible sidebar transitions', completed: true },
      { id: 'sub-2-2', text: 'Configure custom splash screen loader animation', completed: false },
      { id: 'sub-2-3', text: 'Add exit animations for card deletion/archive', completed: false }
    ]
  },
  {
    id: 'demo-task-3',
    title: 'Prepare for AI Architecture Lecture',
    description: 'Review transformer attention weights and sequence alignment algorithms for study guide.',
    category: 'Study',
    priority: 'High',
    dueDate: getDateOffset(0), // Today
    dueTime: '18:00',
    status: 'Pending',
    createdAt: getTimestampOffset(-1),
    completedAt: null,
    archived: false,
    subtasks: [
      { id: 'sub-3-1', text: 'Summarize Multi-Head Attention mechanics', completed: false },
      { id: 'sub-3-2', text: 'Review dynamic sequence alignment matrices', completed: false }
    ]
  },
  {
    id: 'demo-task-4',
    title: 'Weekly Financial Portfolio Review',
    description: 'Categorize expenses, check subscriptions, and log standard investment benchmarks.',
    category: 'Finance',
    priority: 'Medium',
    dueDate: getDateOffset(1), // Tomorrow
    dueTime: '09:00',
    status: 'Pending',
    createdAt: getTimestampOffset(-1),
    completedAt: null,
    archived: false,
    subtasks: [
      { id: 'sub-4-1', text: 'Categorize business subscription receipts', completed: false },
      { id: 'sub-4-2', text: 'Compare portfolio values against benchmark indices', completed: false }
    ]
  },
  {
    id: 'demo-task-5',
    title: 'Cardio and Endurance Session',
    description: 'Complete 5km zone 2 aerobic run and core stability workout routine.',
    category: 'Health',
    priority: 'Low',
    dueDate: getDateOffset(-2), // 2 days ago
    dueTime: '07:00',
    status: 'Completed',
    createdAt: getTimestampOffset(-2),
    completedAt: getTimestampOffset(-2),
    archived: false,
    subtasks: [
      { id: 'sub-5-1', text: 'Run 5km keeping heart rate in Zone 2', completed: true },
      { id: 'sub-5-2', text: 'Execute 15-minute core stability routine', completed: true }
    ]
  },
  {
    id: 'demo-task-6',
    title: 'Personal Portfolio Project Polish',
    description: 'Clean up Git commits, write structured markdown files, and submit build configurations.',
    category: 'Personal',
    priority: 'Medium',
    dueDate: getDateOffset(-1), // Yesterday
    dueTime: '23:00',
    status: 'Completed',
    createdAt: getTimestampOffset(-3),
    completedAt: getTimestampOffset(-1),
    archived: false,
    subtasks: [
      { id: 'sub-6-1', text: 'Rebase commits and remove temp files', completed: true },
      { id: 'sub-6-2', text: 'Draft comprehensive technical README.md', completed: true }
    ]
  },
  {
    id: 'demo-task-7',
    title: 'Draft Q3 Product Roadmap',
    description: 'Outline key features for the product release, establish timeline targets, and document milestones.',
    category: 'Work',
    priority: 'Medium',
    dueDate: getDateOffset(5), // 5 days later
    dueTime: '14:00',
    status: 'Pending',
    createdAt: getTimestampOffset(0),
    completedAt: null,
    archived: false,
    subtasks: [
      { id: 'sub-7-1', text: 'Define core software epics and priorities', completed: false },
      { id: 'sub-7-2', text: 'Align target release windows with tech leads', completed: false },
      { id: 'sub-7-3', text: 'Draft summary roadmap presentation slides', completed: false }
    ]
  }
];

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage('taskflow-tasks', initialDemoTasks);
  const [notifications, setNotifications] = useLocalStorage('taskflow-notifications', []);
  const [notificationPrefs, setNotificationPrefs] = useLocalStorage('taskflow-notification-prefs', {
    dueTodayAlerts: true,
    overdueAlerts: true,
    upcomingAlerts: true,
    completionAlerts: true
  });

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    category: 'All',
    priority: 'All',
    status: 'All',
    dueDate: 'All'
  });
  const [sortBy, setSortBy] = useState('Newest');

  // Trigger automatic system notifications for deadlines
  useEffect(() => {
    if (tasks.length === 0) return;

    const todayStr = new Date().toISOString().split('T')[0];
    const newNotifications = [...notifications];
    let updated = false;

    tasks.forEach(task => {
      if (task.archived || task.status === 'Completed') return;

      // 1. Due Today Check
      if (notificationPrefs.dueTodayAlerts && isDueToday(task.dueDate)) {
        const id = `notif-today-${task.id}`;
        if (!newNotifications.some(n => n.id === id)) {
          newNotifications.unshift({
            id,
            taskId: task.id,
            type: 'due-today',
            title: 'Task Due Today',
            message: `"${task.title}" is due today at ${task.dueTime || 'end of day'}.`,
            timestamp: new Date().toISOString(),
            read: false
          });
          updated = true;
        }
      }

      // 2. Overdue Check
      if (notificationPrefs.overdueAlerts && isOverdue(task.dueDate, task.status)) {
        const id = `notif-overdue-${task.id}`;
        if (!newNotifications.some(n => n.id === id)) {
          newNotifications.unshift({
            id,
            taskId: task.id,
            type: 'overdue',
            title: 'Task Overdue',
            message: `"${task.title}" is overdue (due: ${task.dueDate}).`,
            timestamp: new Date().toISOString(),
            read: false
          });
          updated = true;
        }
      }
    });

    if (updated) {
      setNotifications(newNotifications);
    }
  }, [tasks, notificationPrefs]);

  // CRUD Actions
  const addTask = (taskData) => {
    const newTask = {
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      completedAt: null,
      archived: false,
      status: 'Pending',
      subtasks: [],
      ...taskData
    };
    setTasks(prev => [newTask, ...prev]);

    if (notificationPrefs.dueTodayAlerts && isDueToday(newTask.dueDate)) {
      addSystemNotification('due-today', 'Task Created: Due Today', `"${newTask.title}" is due today.`);
    }
  };

  const editTask = (taskId, updatedFields) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const isNowCompleted = updatedFields.status === 'Completed';
        const wasCompleted = task.status === 'Completed';
        
        let completedAt = task.completedAt;
        if (isNowCompleted && !wasCompleted) {
          completedAt = new Date().toISOString();
          if (notificationPrefs.completionAlerts) {
            addSystemNotification('completion', 'Task Completed!', `You have completed: "${task.title}". Keep it up!`);
          }
        } else if (!isNowCompleted) {
          completedAt = null;
        }

        return { ...task, ...updatedFields, completedAt };
      }
      return task;
    }));
  };

  const deleteTask = (taskId) => {
    const taskToDelete = tasks.find(t => t.id === taskId);
    setTasks(prev => prev.filter(task => task.id !== taskId));
    if (taskToDelete) {
      addSystemNotification('info', 'Task Deleted', `"${taskToDelete.title}" has been permanently removed.`);
    }
  };

  const duplicateTask = (taskId) => {
    const original = tasks.find(t => t.id === taskId);
    if (!original) return;

    const copy = {
      ...original,
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title: `${original.title} (Copy)`,
      createdAt: new Date().toISOString(),
      completedAt: original.status === 'Completed' ? new Date().toISOString() : null,
      subtasks: original.subtasks ? original.subtasks.map(s => ({ ...s, id: `sub-copy-${Date.now()}-${Math.random().toString(36).substr(2, 4)}` })) : []
    };

    setTasks(prev => {
      const idx = prev.findIndex(t => t.id === taskId);
      const copyList = [...prev];
      copyList.splice(idx + 1, 0, copy);
      return copyList;
    });

    addSystemNotification('info', 'Task Duplicated', `Created duplicate of "${original.title}".`);
  };

  const markComplete = (taskId) => {
    editTask(taskId, { status: 'Completed' });
  };

  const changeStatus = (taskId, status) => {
    editTask(taskId, { status });
  };

  const archiveTask = (taskId) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, archived: true } : task
    ));
    const archivedTask = tasks.find(t => t.id === taskId);
    if (archivedTask) {
      addSystemNotification('info', 'Task Archived', `"${archivedTask.title}" has been archived.`);
    }
  };

  const clearAllTasks = () => {
    setTasks([]);
    setNotifications([]);
    addSystemNotification('info', 'Workspace Reset', 'All tasks have been cleared.');
  };

  const resetAllData = () => {
    setTasks(initialDemoTasks);
    setNotifications([]);
    setFilters({
      category: 'All',
      priority: 'All',
      status: 'All',
      dueDate: 'All'
    });
    setSortBy('Newest');
    addSystemNotification('info', 'System Reset', 'TaskFlow was restored to initial demo configuration.');
  };

  const importTasks = (importedTasks) => {
    setTasks(prev => {
      const prevIds = new Set(prev.map(t => t.id));
      const filteredImported = importedTasks.filter(t => !prevIds.has(t.id));
      return [...filteredImported, ...prev];
    });
    addSystemNotification('success', 'Tasks Imported', `Successfully imported ${importedTasks.length} tasks.`);
  };

  const toggleSubtask = (taskId, subtaskId) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const updatedSubtasks = task.subtasks ? task.subtasks.map(sub => 
          sub.id === subtaskId ? { ...sub, completed: !sub.completed } : sub
        ) : [];
        return { ...task, subtasks: updatedSubtasks };
      }
      return task;
    }));
  };

  // Notification Helpers
  const addSystemNotification = (type, title, message) => {
    const newNotif = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type,
      title,
      message,
      timestamp: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (notifId) => {
    setNotifications(prev => prev.map(n => 
      n.id === notifId ? { ...n, read: true } : n
    ));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      notifications,
      notificationPrefs,
      setNotificationPrefs,
      searchQuery,
      setSearchQuery,
      filters,
      setFilters,
      sortBy,
      setSortBy,
      addTask,
      editTask,
      deleteTask,
      duplicateTask,
      markComplete,
      changeStatus,
      archiveTask,
      clearAllTasks,
      resetAllData,
      importTasks,
      toggleSubtask,
      addSystemNotification,
      markNotificationRead,
      clearAllNotifications
    }}>
      {children}
    </TaskContext.Provider>
  );
}
