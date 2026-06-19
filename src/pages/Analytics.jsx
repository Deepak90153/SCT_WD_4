import React, { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { FiActivity, FiPieChart, FiBarChart2, FiAward, FiCheckCircle, FiClock, FiCalendar } from 'react-icons/fi';
import ProgressRing from '../components/ProgressRing';
import { CategoryDonutChart, WeeklyBarChart, ActivityTimeline } from '../components/Charts';
import { calculateProductivityScore, getCategoryDistribution, getCompletionTrends, getWeeklyStats } from '../utils/analyticsHelpers';

export default function Analytics() {
  const { tasks } = useContext(TaskContext);

  // Compute stats
  const activeTasks = tasks.filter(t => !t.archived);
  const totalCount = activeTasks.length;
  const completedTasks = activeTasks.filter(t => t.status === 'Completed');
  const completedCount = completedTasks.length;

  const score = calculateProductivityScore(tasks);
  const categoryData = getCategoryDistribution(tasks);
  const weeklyTrends = getCompletionTrends(tasks);
  const weeklyStats = getWeeklyStats(tasks);

  // Daily, Weekly, Monthly Productivity Indicators
  const todayStr = new Date().toISOString().split('T')[0];
  const completedToday = activeTasks.filter(t => t.status === 'Completed' && t.completedAt && t.completedAt.split('T')[0] === todayStr).length;

  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  const completedThisWeek = activeTasks.filter(t => t.status === 'Completed' && t.completedAt && new Date(t.completedAt) >= oneWeekAgo).length;

  const oneMonthAgo = new Date();
  oneMonthAgo.setDate(oneMonthAgo.getDate() - 30);
  const completedThisMonth = activeTasks.filter(t => t.status === 'Completed' && t.completedAt && new Date(t.completedAt) >= oneMonthAgo).length;

  return (
    <div className="flex flex-col gap-6">
      {/* Metrics Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Core Productivity Index */}
        <div className="p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 shadow-xs flex flex-col items-center text-center gap-4">
          <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
            <FiAward className="w-4 h-4 text-primary" />
            Productivity score
          </h4>
          <ProgressRing percentage={score} size={135} strokeWidth={9} />
          <div className="flex flex-col gap-1">
            <span className="text-sm font-extrabold text-text-custom">
              {score >= 80 ? 'Elite Performance' : score >= 50 ? 'Steady Execution' : 'Room to Grow'}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 max-w-[200px] leading-normal font-medium">
              Ratio of completed tasks relative to total tasks currently in board.
            </span>
          </div>
        </div>

        {/* Daily / Weekly / Monthly stats bars */}
        <div className="md:col-span-2 p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 shadow-xs flex flex-col justify-between gap-5">
          <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-3">
            <FiActivity className="w-4 h-4 text-secondary" />
            Productivity Intervals
          </h4>

          <div className="flex-1 flex flex-col justify-center gap-4">
            {/* Daily Completions */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-text-custom">Daily Completed Tasks</span>
                <span className="text-slate-400 dark:text-slate-500">{completedToday} tasks</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div 
                  className="h-full bg-secondary transition-all duration-1000 ease-out"
                  style={{ width: `${Math.min(100, (completedToday / Math.max(1, totalCount)) * 100)}%` }}
                />
              </div>
            </div>

            {/* Weekly Completions */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-text-custom">Weekly Output Volume</span>
                <span className="text-slate-400 dark:text-slate-500">{completedThisWeek} tasks</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-1000 ease-out"
                  style={{ width: `${Math.min(100, (completedThisWeek / Math.max(1, totalCount)) * 100)}%` }}
                />
              </div>
            </div>

            {/* Monthly Completions */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-text-custom">Monthly Completion Velocity</span>
                <span className="text-slate-400 dark:text-slate-500">{completedThisMonth} tasks</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div 
                  className="h-full bg-accent transition-all duration-1000 ease-out"
                  style={{ width: `${Math.min(100, (completedThisMonth / Math.max(1, totalCount)) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mid section: Donut Chart & Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category distribution */}
        <div className="p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 shadow-xs flex flex-col gap-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-1.5">
            <FiPieChart className="w-4.5 h-4.5 text-primary" />
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
              Category Distribution
            </h4>
          </div>
          <CategoryDonutChart data={categoryData} />
        </div>

        {/* Weekly Completion Trend Chart */}
        <div className="p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 shadow-xs flex flex-col gap-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <FiBarChart2 className="w-4.5 h-4.5 text-secondary" />
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                Completion Trends
              </h4>
            </div>
            <div className="flex gap-3 text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span>Completed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>Created</span>
              </div>
            </div>
          </div>
          <WeeklyBarChart data={weeklyTrends} />
        </div>
      </div>

      {/* Bottom section: Recent Completions feed */}
      <div className="p-6 rounded-2xl bg-card-custom border border-slate-200/50 dark:border-slate-800 shadow-xs flex flex-col gap-4">
        <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
          <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
            <FiCheckCircle className="w-4 h-4 text-success" />
            Activity Log & Completion History
          </h4>
        </div>
        <ActivityTimeline tasks={tasks} />
      </div>
    </div>
  );
}
