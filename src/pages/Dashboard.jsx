import React, { useContext, useState, useEffect } from 'react';
import { TaskContext } from '../context/TaskContext';
import { Link } from 'react-router-dom';
import { FiCheckSquare, FiCheckCircle, FiClock, FiAlertTriangle, FiPlus, FiArrowRight, FiActivity, FiTrendingUp, FiPlay, FiPause, FiRotateCcw, FiAward } from 'react-icons/fi';
import AnalyticsCard from '../components/AnalyticsCard';
import { WeeklyBarChart, CategoryDonutChart, ActivityTimeline } from '../components/Charts';
import ProgressRing from '../components/ProgressRing';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import { calculateProductivityScore, getCategoryDistribution, getCompletionTrends, getWeeklyStats } from '../utils/analyticsHelpers';

export default function Dashboard() {
  const { tasks, addSystemNotification } = useContext(TaskContext);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  // ---------------------------------------------------------
  // POMODORO FOCUS TIMER STATE
  // ---------------------------------------------------------
  const [timerMode, setTimerMode] = useState('focus'); // 'focus' or 'break'
  const [timeRemaining, setTimeRemaining] = useState(1500); // 25 min in seconds (1500)
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState('');

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    let interval = null;
    if (isTimerRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
    } else if (timeRemaining === 0) {
      setIsTimerRunning(false);
      
      if (timerMode === 'focus') {
        const linkedTask = tasks.find(t => t.id === selectedTaskId);
        const msg = linkedTask 
          ? `Great focus! You completed 25 minutes of work on "${linkedTask.title}".`
          : 'Great focus session! Take a short 5-minute break.';
        
        addSystemNotification('success', 'Focus Session Done!', msg);
        alert(msg);
        
        // Auto switch to break
        setTimerMode('break');
        setTimeRemaining(300); // 5 min break
      } else {
        const msg = 'Break finished! Time to select a task and start focusing again.';
        addSystemNotification('info', 'Break Finished', msg);
        alert(msg);
        
        // Auto switch to focus
        setTimerMode('focus');
        setTimeRemaining(1500); // 25 min focus
      }
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeRemaining, timerMode, selectedTaskId, tasks]);

  const handleToggleTimer = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setTimeRemaining(timerMode === 'focus' ? 1500 : 300);
  };

  const handleModeChange = (mode) => {
    setIsTimerRunning(false);
    setTimerMode(mode);
    setTimeRemaining(mode === 'focus' ? 1500 : 300);
  };

  // Compute metrics
  const activeTasks = tasks.filter(t => !t.archived);
  const totalCount = activeTasks.length;
  const completedCount = activeTasks.filter(t => t.status === 'Completed').length;
  const pendingCount = activeTasks.filter(t => t.status === 'Pending').length;
  const inProgressCount = activeTasks.filter(t => t.status === 'In Progress').length;
  const activePendingCount = pendingCount + inProgressCount;
  
  // Overdue count
  const todayStr = new Date().toISOString().split('T')[0];
  const overdueCount = activeTasks.filter(t => t.status !== 'Completed' && t.dueDate && t.dueDate < todayStr).length;

  const productivityScore = calculateProductivityScore(tasks);
  const weeklyStats = getWeeklyStats(tasks);
  const barChartData = getCompletionTrends(tasks);

  // List of active pending/in-progress tasks for Pomodoro selection
  const pomodoroTaskOptions = activeTasks.filter(t => t.status !== 'Completed');

  // Recent Tasks
  const recentTasks = activeTasks.slice(0, 3);

  const handleEditTask = (task) => {
    setTaskToEdit(task);
    setIsFormOpen(true);
  };

  const handleAddNewTask = () => {
    setTaskToEdit(null);
    setIsFormOpen(true);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/15 border border-primary/20 dark:border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex flex-col gap-1 z-10">
          <h2 className="text-2xl font-bold font-heading text-text-custom">
            Welcome back, <span className="text-gradient">Deepak</span>
          </h2>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 leading-normal">
            You completed {completedCount} out of {totalCount} tasks. Your current productivity index is {productivityScore}%.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddNewTask}
          className="px-5 py-2.5 rounded-xl bg-primary hover:bg-opacity-95 text-white text-xs font-extrabold shadow-md flex items-center gap-1.5 cursor-pointer self-start sm:self-center transition-all hover:scale-[1.02] z-10"
        >
          <FiPlus className="w-4 h-4" />
          <span>New Task</span>
        </button>
      </div>

      {/* Numerical Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <AnalyticsCard
          title="Total Tasks"
          value={totalCount}
          subtext="Active in board"
          icon={FiCheckSquare}
          color="primary"
        />
        <AnalyticsCard
          title="Completed"
          value={completedCount}
          subtext={`${productivityScore}% completion rate`}
          icon={FiCheckCircle}
          trend={weeklyStats.trend}
          color="success"
        />
        <AnalyticsCard
          title="Pending / Progress"
          value={activePendingCount}
          subtext={`${inProgressCount} currently active`}
          icon={FiClock}
          color="secondary"
        />
        <AnalyticsCard
          title="Overdue Tasks"
          value={overdueCount}
          subtext="Require attention"
          icon={FiAlertTriangle}
          trend={overdueCount > 0 ? 'down' : 'neutral'}
          color="danger"
        />
      </div>

      {/* Mid section: Productivity score, Pomodoro Widget, and Weekly Chart */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Productivity score gauge */}
        <div className="p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 flex flex-col items-center justify-between min-h-[320px] shadow-xs">
          <div className="w-full flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-heading font-extrabold text-sm text-text-custom flex items-center gap-2">
              <FiActivity className="w-4 h-4 text-primary" />
              <span>Productivity Score</span>
            </h3>
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-500 text-[10px] font-bold">
              Dynamic
            </span>
          </div>
          <div className="my-5">
            <ProgressRing percentage={productivityScore} size={130} strokeWidth={9} />
          </div>
          <div className="text-center">
            <h4 className="text-xs font-bold text-text-custom">
              {productivityScore >= 80 ? 'Excellent Focus!' : productivityScore >= 50 ? 'Steady Progress' : 'Time to Focus'}
            </h4>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1.5 max-w-[200px] leading-normal mx-auto font-medium">
              Keep checking off tasks due today to stabilize your scoring average.
            </p>
          </div>
        </div>

        {/* Pomodoro Focus Timer Widget */}
        <div className="p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 flex flex-col justify-between min-h-[320px] shadow-xs">
          <div className="w-full flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-heading font-extrabold text-sm text-text-custom flex items-center gap-2">
              <FiClock className="w-4.5 h-4.5 text-secondary animate-pulse-subtle" />
              <span>Pomodoro Timer</span>
            </h3>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleModeChange('focus')}
                className={`px-2.5 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  timerMode === 'focus' ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500'
                }`}
              >
                Focus
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('break')}
                className={`px-2.5 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  timerMode === 'break' ? 'bg-success text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500'
                }`}
              >
                Break
              </button>
            </div>
          </div>

          {/* Time digits */}
          <div className="flex flex-col items-center justify-center my-4">
            <span className="text-4xl md:text-5xl font-extrabold font-heading text-text-custom tracking-wider font-mono">
              {formatTime(timeRemaining)}
            </span>
            <span className="text-[9px] uppercase tracking-widest font-bold text-slate-400 dark:text-slate-500 mt-1">
              {timerMode === 'focus' ? 'Time to work' : 'Relax time'}
            </span>
          </div>

          {/* Task Linker Dropdown */}
          {timerMode === 'focus' && (
            <div className="flex flex-col gap-1 w-full px-2">
              <select
                value={selectedTaskId}
                onChange={(e) => setSelectedTaskId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 text-[11px] font-semibold text-text-custom focus:outline-none outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="">-- Link an Active Task --</option>
                {pomodoroTaskOptions.map(t => (
                  <option key={t.id} value={t.id}>{t.title}</option>
                ))}
              </select>
            </div>
          )}

          {/* Controls buttons */}
          <div className="flex justify-center items-center gap-4 mt-2">
            <button
              type="button"
              onClick={handleToggleTimer}
              className={`p-3 rounded-full cursor-pointer transition-all hover:scale-105 ${
                isTimerRunning 
                  ? 'bg-warning text-white shadow-md shadow-amber-500/10' 
                  : 'bg-primary text-white shadow-md shadow-indigo-500/10'
              }`}
            >
              {isTimerRunning ? <FiPause className="w-4 h-4" /> : <FiPlay className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={handleResetTimer}
              className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer transition-all hover:scale-105"
              title="Reset Timer"
            >
              <FiRotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Weekly Completion Chart */}
        <div className="p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 flex flex-col justify-between min-h-[320px] shadow-xs md:col-span-2 lg:col-span-1">
          <div className="w-full flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-heading font-extrabold text-sm text-text-custom flex items-center gap-2">
              <FiTrendingUp className="w-4 h-4 text-secondary" />
              <span>Completion Velocity</span>
            </h3>
          </div>
          <WeeklyBarChart data={barChartData} />
        </div>
      </div>

      {/* Bottom section: Recent Tasks & Activity Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Tasks List */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 flex flex-col gap-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-heading font-extrabold text-sm text-text-custom flex items-center gap-2">
              <FiCheckSquare className="w-4 h-4 text-primary" />
              <span>Priority Action Items</span>
            </h3>
            <Link
              to="/dashboard/tasks"
              className="text-xs font-bold text-primary hover:text-accent flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>View all</span>
              <FiArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            {recentTasks.length === 0 ? (
              <div className="text-center py-10 text-slate-400 dark:text-slate-500">
                <p className="text-sm font-medium">No active tasks in your board.</p>
                <button
                  onClick={handleAddNewTask}
                  className="mt-3 text-xs font-bold text-primary hover:underline cursor-pointer"
                >
                  Create one now
                </button>
              </div>
            ) : (
              recentTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                />
              ))
            )}
          </div>
        </div>

        {/* Activity Completion Feed */}
        <div className="p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 flex flex-col gap-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-heading font-extrabold text-sm text-text-custom flex items-center gap-2">
              <FiCheckCircle className="w-4 h-4 text-success" />
              <span>Recent Activity Feed</span>
            </h3>
          </div>
          <ActivityTimeline tasks={tasks} />
        </div>
      </div>

      {/* Task Form Modal */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        taskToEdit={taskToEdit}
      />
    </div>
  );
}
