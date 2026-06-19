export function exportTasksToJSON(tasks) {
  try {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(tasks, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `TaskFlow-Tasks-${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    return true;
  } catch (error) {
    console.error('Failed to export tasks:', error);
    return false;
  }
}

export function importTasksFromJSON(file, callback) {
  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const parsedData = JSON.parse(event.target.result);
      if (Array.isArray(parsedData)) {
        // Validate basic task structure
        const validatedTasks = parsedData.map(task => {
          return {
            id: task.id || `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            title: task.title || 'Untitled Task',
            description: task.description || '',
            category: task.category || 'Work',
            priority: task.priority || 'Medium',
            dueDate: task.dueDate || '',
            dueTime: task.dueTime || '',
            status: task.status || 'Pending',
            createdAt: task.createdAt || new Date().toISOString(),
            completedAt: task.completedAt || null,
            archived: task.archived || false
          };
        });
        callback(null, validatedTasks);
      } else {
        callback(new Error('Invalid format: file must contain a JSON array.'));
      }
    } catch (error) {
      callback(new Error('Invalid JSON file.'));
    }
  };
  reader.onerror = () => callback(new Error('Failed to read file.'));
  reader.readAsText(file);
}

export function isDueToday(dueDateString) {
  if (!dueDateString) return false;
  const today = new Date().toISOString().split('T')[0];
  return dueDateString === today;
}

export function isOverdue(dueDateString, status) {
  if (!dueDateString || status === 'Completed') return false;
  const today = new Date().toISOString().split('T')[0];
  return dueDateString < today;
}

export function isUpcoming(dueDateString) {
  if (!dueDateString) return false;
  const today = new Date().toISOString().split('T')[0];
  return dueDateString > today;
}
