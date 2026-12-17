import { validatePriority, validateDueDate } from './validation.js';
export function normalizeTask(task) {
  return {...task, priority: validatePriority(task.priority) ? task.priority : 'media', dueDate: validateDueDate(task.dueDate) ? task.dueDate : ''};
}
export function createTask(title, description, priority = 'media', dueDate = '') {
  return normalizeTask({ id: crypto.randomUUID(), title, description, completed: false, priority, dueDate });
}
export function editTask(tasks, id, title, description, priority, dueDate) {
  return tasks.map(t => t.id === id ? normalizeTask({...t, title, description, priority, dueDate}) : t);
}
export function setTaskStatus(tasks, id, completed) { return tasks.map(t => t.id === id ? {...t, completed} : t); }
export function removeTask(tasks, id) { return tasks.filter(t => t.id !== id); }
// Refactorización acotada: un solo recorrido, mismas claves y semántica booleana.
export function summarizeTasks(tasks) {
  let pending = 0, completed = 0;
  for (const t of tasks) {
    if (t.completed === false) pending++;
    if (t.completed === true) completed++;
  }
  return {total: tasks.length, pending, completed};
}

// REQ-002: la búsqueda devuelve coincidencias sin modificar las tareas.
export function searchTasks(tasks, query) {
  const term = String(query ?? '').trim().toLowerCase();
  return tasks.filter(task => task.title.toLowerCase().includes(term));
}
