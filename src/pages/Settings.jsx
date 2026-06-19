import React, { useContext, useRef } from 'react';
import { TaskContext } from '../context/TaskContext';
import { useTheme } from '../hooks/useTheme';
import { exportTasksToJSON, importTasksFromJSON } from '../utils/taskHelpers';
import { FiSun, FiMoon, FiDownload, FiUpload, FiRotateCcw, FiTrash2, FiBell, FiEye } from 'react-icons/fi';

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const {
    tasks,
    importTasks,
    resetAllData,
    clearAllTasks,
    notificationPrefs,
    setNotificationPrefs,
    addSystemNotification
  } = useContext(TaskContext);

  const fileInputRef = useRef(null);

  const handleTogglePref = (key) => {
    setNotificationPrefs(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleExport = () => {
    const success = exportTasksToJSON(tasks);
    if (success) {
      addSystemNotification('success', 'Data Exported', 'Your workspace tasks JSON file was downloaded.');
    }
  };

  const handleImportClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    importTasksFromJSON(file, (err, importedTasks) => {
      if (err) {
        addSystemNotification('overdue', 'Import Failed', `Failed to parse tasks file: ${err.message}`);
      } else {
        importTasks(importedTasks);
      }
    });
    e.target.value = '';
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6 w-full">
      {/* 1. Theme Configuration */}
      <div className="p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 shadow-xs flex flex-col gap-4">
        <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
          <h3 className="font-heading font-extrabold text-sm text-text-custom flex items-center gap-2">
            <FiEye className="w-4.5 h-4.5 text-primary" />
            Appearance theme
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`p-4 rounded-xl border flex flex-col items-center gap-2 cursor-pointer transition-all duration-200 ${
              theme === 'light'
                ? 'bg-primary/5 border-primary text-primary font-bold'
                : 'bg-slate-50/50 dark:bg-slate-900/10 border-slate-200/60 dark:border-slate-800 text-slate-400 dark:text-slate-500 hover:text-text-custom'
            }`}
          >
            <FiSun className="w-6 h-6" />
            <span className="text-xs">Light Theme</span>
          </button>

          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`p-4 rounded-xl border flex flex-col items-center gap-2 cursor-pointer transition-all duration-200 ${
              theme === 'dark'
                ? 'bg-primary/5 border-primary text-primary font-bold'
                : 'bg-slate-50/50 dark:bg-slate-900/10 border-slate-200/60 dark:border-slate-800 text-slate-400 dark:text-slate-500 hover:text-text-custom'
            }`}
          >
            <FiMoon className="w-6 h-6" />
            <span className="text-xs">Dark Theme</span>
          </button>
        </div>
      </div>

      {/* 2. Notification Preferences */}
      <div className="p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 shadow-xs flex flex-col gap-4">
        <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
          <h3 className="font-heading font-extrabold text-sm text-text-custom flex items-center gap-2">
            <FiBell className="w-4.5 h-4.5 text-secondary" />
            Notification preferences
          </h3>
        </div>

        <div className="flex flex-col gap-4">
          {/* Due Today */}
          <label className="flex items-center justify-between cursor-pointer p-1">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-bold text-text-custom">Tasks Due Today</span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal font-medium">Alert me when a pending task matches the current date.</span>
            </div>
            <input
              type="checkbox"
              checked={notificationPrefs.dueTodayAlerts}
              onChange={() => handleTogglePref('dueTodayAlerts')}
              className="w-4.5 h-4.5 rounded-sm border-slate-300 dark:border-slate-700 accent-primary cursor-pointer focus:ring-0"
            />
          </label>

          {/* Overdue */}
          <label className="flex items-center justify-between cursor-pointer p-1">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-bold text-text-custom">Overdue Reminders</span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal font-medium">Flag active items that pass their scheduled deadline dates.</span>
            </div>
            <input
              type="checkbox"
              checked={notificationPrefs.overdueAlerts}
              onChange={() => handleTogglePref('overdueAlerts')}
              className="w-4.5 h-4.5 rounded-sm border-slate-300 dark:border-slate-700 accent-primary cursor-pointer focus:ring-0"
            />
          </label>

          {/* Completion */}
          <label className="flex items-center justify-between cursor-pointer p-1">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-bold text-text-custom">Milestone Alerts</span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal font-medium">Show visual congratulatory banners upon checking tasks complete.</span>
            </div>
            <input
              type="checkbox"
              checked={notificationPrefs.completionAlerts}
              onChange={() => handleTogglePref('completionAlerts')}
              className="w-4.5 h-4.5 rounded-sm border-slate-300 dark:border-slate-700 accent-primary cursor-pointer focus:ring-0"
            />
          </label>
        </div>
      </div>

      {/* 3. Data Portability */}
      <div className="p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 shadow-xs flex flex-col gap-4">
        <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
          <h3 className="font-heading font-extrabold text-sm text-text-custom flex items-center gap-2">
            <FiDownload className="w-4.5 h-4.5 text-accent" />
            Data import & export
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Export */}
          <button
            type="button"
            onClick={handleExport}
            className="p-4 rounded-xl border border-slate-200/60 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/10 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-text-custom transition-all flex items-center justify-center gap-2 cursor-pointer font-bold text-xs"
          >
            <FiDownload className="w-4 h-4" />
            <span>Export Tasks (JSON)</span>
          </button>

          {/* Import */}
          <div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".json"
              className="hidden"
            />
            <button
              type="button"
              onClick={handleImportClick}
              className="w-full p-4 rounded-xl border border-slate-200/60 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/10 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-text-custom transition-all flex items-center justify-center gap-2 cursor-pointer font-bold text-xs"
            >
              <FiUpload className="w-4 h-4" />
              <span>Import Tasks (JSON)</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4. Danger Zone */}
      <div className="p-6 rounded-2xl bg-card-custom border border-danger/20 dark:border-danger/10 shadow-xs flex flex-col gap-4">
        <div className="border-b border-danger/15 pb-3">
          <h3 className="font-heading font-extrabold text-sm text-danger flex items-center gap-2">
            <FiTrash2 className="w-4.5 h-4.5" />
            Danger Zone
          </h3>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5 max-w-md">
            <span className="text-xs font-bold text-text-custom">System Operations</span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal font-medium">Resetting restores the platform to initial demo data. Clearing deletes everything.</span>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Restore system demo settings? All current tasks will be overwritten.')) {
                  resetAllData();
                }
              }}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer transition-all"
            >
              <FiRotateCcw className="w-3.5 h-3.5 inline mr-1" />
              Reset Demo
            </button>
            
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Delete all tasks and notifications permanently? This action is irreversible.')) {
                  clearAllTasks();
                }
              }}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-danger hover:bg-opacity-90 text-white text-xs font-bold cursor-pointer transition-all hover:scale-[1.02]"
            >
              <FiTrash2 className="w-3.5 h-3.5 inline mr-1" />
              Delete All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
