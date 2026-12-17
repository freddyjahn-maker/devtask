import { normalizeTask } from './task-model.js';
import { initialTasks } from './data/initial-tasks.js';
const KEY = 'devtask-day03-tasks-v1';
export function loadTasks() {
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === null) {
      const seeded = initialTasks.map(t => ({...t}));
      saveTasks(seeded);
      return seeded;
    }
    const tasks = JSON.parse(stored);
    return Array.isArray(tasks) ? tasks.filter(t => t && typeof t.id === 'string' && typeof t.title === 'string' && typeof t.description === 'string' && typeof t.completed === 'boolean').map(normalizeTask) : [];
  } catch { return []; }
}
export function saveTasks(tasks) { localStorage.setItem(KEY, JSON.stringify(tasks)); }
