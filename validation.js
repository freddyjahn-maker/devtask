export function validateTitle(title) {
  return typeof title === 'string' && title.trim().length > 0 && title.trim().length <= 80;
}
export const PRIORITIES = ['baja', 'media', 'alta'];
export function validatePriority(value) { return PRIORITIES.includes(value); }
export function validateDueDate(value) {
  if (value === '') return true;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
