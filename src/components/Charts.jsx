import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Category color configurations matching standard palettes
const CATEGORY_COLORS = {
  Work: { stroke: 'stroke-primary', fill: 'bg-primary', hex: '#4F46E5', text: 'text-primary' },
  Personal: { stroke: 'stroke-cyan-500', fill: 'bg-cyan-500', hex: '#06B6D4', text: 'text-cyan-500' },
  Study: { stroke: 'stroke-accent', fill: 'bg-accent', hex: '#8B5CF6', text: 'text-accent' },
  Health: { stroke: 'stroke-success', fill: 'bg-success', hex: '#10B981', text: 'text-success' },
  Finance: { stroke: 'stroke-warning', fill: 'bg-warning', hex: '#F59E0B', text: 'text-warning' }
};

// ---------------------------------------------------------
// DONUT CHART: Category Distribution
// ---------------------------------------------------------
export function CategoryDonutChart({ data = [] }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const size = 200;
  const strokeWidth = 24;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let accumulatedPercentage = 0;

  if (total === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-56 text-slate-400 dark:text-slate-500">
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            className="stroke-slate-100 dark:stroke-slate-800"
            strokeWidth={strokeWidth}
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
        </svg>
        <p className="mt-4 text-sm font-medium">No tasks available for distribution</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-8 py-4">
      {/* SVG Donut */}
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            className="stroke-slate-100 dark:stroke-slate-800"
            strokeWidth={strokeWidth}
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
          {data.map((item, idx) => {
            if (item.value === 0) return null;
            
            const pct = item.value / total;
            const strokeDashoffset = circumference - pct * circumference;
            const strokeDasharray = circumference;
            const rotationOffset = accumulatedPercentage * 360;
            
            accumulatedPercentage += pct;

            const categoryConfig = CATEGORY_COLORS[item.name] || CATEGORY_COLORS.Work;
            const isHovered = hoveredIdx === idx;

            return (
              <motion.circle
                key={item.name}
                stroke={categoryConfig.hex}
                strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                r={radius}
                cx={size / 2}
                cy={size / 2}
                style={{
                  transformOrigin: '50% 50%',
                  rotate: `${rotationOffset}deg`,
                  cursor: 'pointer',
                  transition: 'stroke-width 0.2s ease'
                }}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, ease: 'easeOut' }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-3xl font-bold font-heading text-text-custom">{total}</span>
          <span className="text-[10px] tracking-wider uppercase font-semibold text-slate-400 dark:text-slate-500">
            Total Tasks
          </span>
        </div>
      </div>

      {/* Legends */}
      <div className="flex flex-col gap-2.5 min-w-[140px]">
        {data.map((item, idx) => {
          const config = CATEGORY_COLORS[item.name] || CATEGORY_COLORS.Work;
          const pctVal = total > 0 ? Math.round((item.value / total) * 100) : 0;
          const isHovered = hoveredIdx === idx;

          return (
            <div 
              key={item.name} 
              className={`flex items-center justify-between p-1.5 rounded-lg transition-all duration-200 ${isHovered ? 'bg-slate-100 dark:bg-slate-800/60 scale-105' : ''}`}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${config.fill}`} />
                <span className="text-sm font-medium text-text-custom">{item.name}</span>
              </div>
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                {item.value} ({pctVal}%)
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// BAR CHART: Weekly Completion Trends
// ---------------------------------------------------------
export function WeeklyBarChart({ data = [] }) {
  const [hoveredBar, setHoveredBar] = useState(null);

  const chartHeight = 160;
  const paddingBottom = 25;
  const totalHeight = chartHeight + paddingBottom;
  const widthMultiplier = 50;
  const totalWidth = Math.max(350, data.length * widthMultiplier);

  // Find max value for scaling
  const maxVal = Math.max(
    3, 
    ...data.map(d => Math.max(d.completed || 0, d.created || 0))
  );

  return (
    <div className="w-full overflow-x-auto select-none pt-6 pb-2">
      <svg viewBox={`0 0 ${totalWidth} ${totalHeight}`} width="100%" height={totalHeight} className="overflow-visible">
        {/* Horizontal gridlines */}
        {[0, 0.5, 1].map((ratio, index) => {
          const y = chartHeight - ratio * chartHeight;
          const gridVal = Math.round(ratio * maxVal);
          return (
            <g key={index}>
              <line 
                x1={0} 
                y1={y} 
                x2={totalWidth} 
                y2={y} 
                className="stroke-slate-200/50 dark:stroke-slate-800/40" 
                strokeDasharray="4 4" 
              />
              <text 
                x={-5} 
                y={y + 4} 
                textAnchor="end" 
                className="fill-slate-400 dark:fill-slate-500 text-[10px] font-semibold"
              >
                {gridVal}
              </text>
            </g>
          );
        })}

        {/* Dynamic Bars */}
        {data.map((day, index) => {
          const colWidth = totalWidth / data.length;
          const xCenter = index * colWidth + colWidth / 2;

          // Bar dimensions
          const completedHeight = ((day.completed || 0) / maxVal) * chartHeight;
          const createdHeight = ((day.created || 0) / maxVal) * chartHeight;

          // Side-by-side offset
          const barWidth = 12;
          const spacing = 3;
          const completedX = xCenter - barWidth - spacing;
          const createdX = xCenter + spacing;

          const completedY = chartHeight - completedHeight;
          const createdY = chartHeight - createdHeight;

          return (
            <g key={day.date}>
              {/* Completed Bar */}
              <motion.rect
                x={completedX}
                y={completedY}
                width={barWidth}
                height={completedHeight}
                rx={4}
                fill="url(#barCompletedGrad)"
                className="cursor-pointer"
                initial={{ height: 0, y: chartHeight }}
                animate={{ height: completedHeight, y: completedY }}
                transition={{ duration: 0.8, delay: index * 0.05, ease: 'easeOut' }}
                onMouseEnter={(e) => setHoveredBar({ index, type: 'completed', value: day.completed, x: completedX + barWidth/2, y: completedY })}
                onMouseLeave={() => setHoveredBar(null)}
              />

              {/* Created Bar */}
              <motion.rect
                x={createdX}
                y={createdY}
                width={barWidth}
                height={createdHeight}
                rx={4}
                fill="url(#barCreatedGrad)"
                className="cursor-pointer"
                initial={{ height: 0, y: chartHeight }}
                animate={{ height: createdHeight, y: createdY }}
                transition={{ duration: 0.8, delay: index * 0.05 + 0.1, ease: 'easeOut' }}
                onMouseEnter={() => setHoveredBar({ index, type: 'created', value: day.created, x: createdX + barWidth/2, y: createdY })}
                onMouseLeave={() => setHoveredBar(null)}
              />

              {/* Day Label */}
              <text 
                x={xCenter} 
                y={chartHeight + 18} 
                textAnchor="middle" 
                className="fill-slate-400 dark:fill-slate-500 font-semibold text-xs"
              >
                {day.label}
              </text>
            </g>
          );
        })}

        {/* Gradients */}
        <defs>
          <linearGradient id="barCompletedGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" />
            <stop offset="100%" stopColor="var(--secondary)" />
          </linearGradient>
          <linearGradient id="barCreatedGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.8} />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity={0.2} />
          </linearGradient>
        </defs>
      </svg>

      {/* Tooltip Overlay */}
      <AnimatePresence>
        {hoveredBar && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute z-10 p-2 text-xs font-semibold rounded-lg shadow-md glassmorphism border border-slate-200 dark:border-slate-800 text-text-custom pointer-events-none"
            style={{
              left: `${hoveredBar.x + 20}px`,
              top: `${hoveredBar.y - 10}px`,
            }}
          >
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${hoveredBar.type === 'completed' ? 'bg-primary' : 'bg-accent'}`} />
              <span>
                {hoveredBar.type === 'completed' ? 'Completed' : 'Created'}: <strong className="text-sm">{hoveredBar.value}</strong>
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ---------------------------------------------------------
// ACTIVITY TIMELINE: Visual Completed Log
// ---------------------------------------------------------
export function ActivityTimeline({ tasks = [] }) {
  const completedTasks = tasks
    .filter(t => t.status === 'Completed' && t.completedAt)
    .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
    .slice(0, 4);

  if (completedTasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-6 text-center text-slate-400 dark:text-slate-500">
        <p className="text-sm font-medium">No recent completions recorded yet.</p>
        <span className="text-xs text-slate-400/80 mt-1">Completed tasks will populate this activity feed.</span>
      </div>
    );
  }

  return (
    <div className="relative border-l-2 border-slate-200/60 dark:border-slate-800 ml-4 py-2 flex flex-col gap-6">
      {completedTasks.map((task, idx) => {
        const dateObj = new Date(task.completedAt);
        const formattedTime = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        const config = CATEGORY_COLORS[task.category] || CATEGORY_COLORS.Work;

        return (
          <motion.div 
            key={task.id} 
            className="relative pl-6"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.4 }}
          >
            {/* Timeline bullet */}
            <span className={`absolute left-[-7px] top-1.5 w-3.5 h-3.5 rounded-full ring-4 ring-background-custom border-2 border-transparent ${config.fill} animate-pulse-subtle`} />
            
            {/* Log item details */}
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                {formattedDate} at {formattedTime}
              </span>
              <h4 className="text-sm font-bold text-text-custom leading-tight mt-1">
                {task.title}
              </h4>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 line-clamp-1">
                {task.description || 'No description supplied.'}
              </p>
              <div className="flex gap-2 items-center mt-1.5">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${config.fill} bg-opacity-10 ${config.text}`}>
                  {task.category}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-500">
                  Completed
                </span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
