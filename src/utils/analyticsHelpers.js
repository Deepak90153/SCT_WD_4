export function calculateProductivityScore(tasks) {
  const activeTasks = tasks.filter(t => !t.archived);
  if (activeTasks.length === 0) return 0;
  const completed = activeTasks.filter(t => t.status === 'Completed').length;
  return Math.round((completed / activeTasks.length) * 100);
}

export function getCategoryDistribution(tasks) {
  const distribution = {
    Work: 0,
    Personal: 0,
    Study: 0,
    Health: 0,
    Finance: 0
  };
  
  tasks.filter(t => !t.archived).forEach(task => {
    if (distribution[task.category] !== undefined) {
      distribution[task.category]++;
    } else {
      distribution['Work']++;
    }
  });
  
  return Object.keys(distribution).map(key => ({
    name: key,
    value: distribution[key]
  }));
}

export function getCompletionTrends(tasks) {
  const trends = [];
  const today = new Date();
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dateString = date.toISOString().split('T')[0];
    const dayLabel = date.toLocaleDateString('en-US', { weekday: 'short' });
    
    const completedCount = tasks.filter(t => 
      t.status === 'Completed' && 
      t.completedAt && 
      t.completedAt.split('T')[0] === dateString
    ).length;
    
    const createdCount = tasks.filter(t => 
      t.createdAt && 
      t.createdAt.split('T')[0] === dateString
    ).length;
    
    trends.push({
      date: dateString,
      label: dayLabel,
      completed: completedCount,
      created: createdCount
    });
  }
  
  return trends;
}

export function getWeeklyStats(tasks) {
  const active = tasks.filter(t => !t.archived);
  const total = active.length;
  const completed = active.filter(t => t.status === 'Completed').length;
  
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  
  const completedThisWeek = active.filter(t => 
    t.status === 'Completed' && 
    t.completedAt && 
    new Date(t.completedAt) >= oneWeekAgo
  ).length;
  
  const completedLastWeek = active.filter(t => 
    t.status === 'Completed' && 
    t.completedAt && 
    new Date(t.completedAt) < oneWeekAgo &&
    new Date(t.completedAt) >= new Date(oneWeekAgo.getTime() - 7 * 24 * 60 * 60 * 1000)
  ).length;
  
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  return {
    completionRate,
    completedThisWeek,
    completedLastWeek,
    trend: completedThisWeek >= completedLastWeek ? 'up' : 'down'
  };
}
