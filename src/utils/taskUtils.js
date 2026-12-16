export const STORAGE_KEY = 'task_manager_items_v1';

export const PRIORITIES = [
  { value: 'low', label: 'Low', weight: 1 },
  { value: 'medium', label: 'Medium', weight: 2 },
  { value: 'high', label: 'High', weight: 3 },
];

export const CATEGORIES = ['Personal', 'Work', 'Study', 'Errands'];

export const MAX_TITLE_LENGTH = 160;

export function createTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function validateTaskTitle(rawTitle) {
  const trimmed = rawTitle.trim();
  if (!trimmed) {
    return 'Please enter a task title.';
  }
  if (trimmed.length > MAX_TITLE_LENGTH) {
    return `Task title must be ${MAX_TITLE_LENGTH} characters or less.`;
  }
  return '';
}

export function loadTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { tasks: [], error: '' };
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return { tasks: [], error: '' };
    }
    const validTasks = parsed
      .filter((item) => item && typeof item.id === 'string' && typeof item.title === 'string')
      .map((item) => ({
        id: item.id,
        title: item.title.trim(),
        completed: Boolean(item.completed),
        priority: ['low', 'medium', 'high'].includes(item.priority) ? item.priority : 'medium',
        category: CATEGORIES.includes(item.category) ? item.category : 'Personal',
        dueDate: typeof item.dueDate === 'string' ? item.dueDate : '',
        createdAt: typeof item.createdAt === 'number' ? item.createdAt : Date.now(),
      }))
      .filter((item) => item.title.length > 0);
    return { tasks: validTasks, error: '' };
  } catch {
    return { tasks: [], error: 'Could not read saved tasks from browser storage.' };
  }
}

export function saveTasks(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return '';
  } catch {
    return 'Changes could not be saved to browser storage.';
  }
}

function parseLocalDate(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return null;
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

export function formatDueDate(dateStr) {
  const parsed = parseLocalDate(dateStr);
  if (!parsed) {
    return null;
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round((parsed.getTime() - today.getTime()) / 86400000);

  let label;
  if (diffDays === 0) {
    label = 'Today';
  } else if (diffDays === 1) {
    label = 'Tomorrow';
  } else if (diffDays === -1) {
    label = 'Yesterday';
  } else {
    const options =
      parsed.getFullYear() === today.getFullYear()
        ? { month: 'short', day: 'numeric' }
        : { month: 'short', day: 'numeric', year: 'numeric' };
    label = parsed.toLocaleDateString('en-US', options);
  }

  return {
    label,
    isOverdue: diffDays < 0,
    isToday: diffDays === 0,
  };
}

const PRIORITY_WEIGHT = {
  high: 3,
  medium: 2,
  low: 1,
};

export function sortTasks(tasks, sortBy) {
  const list = [...tasks];

  if (sortBy === 'priority') {
    return list.sort((a, b) => {
      const diff = (PRIORITY_WEIGHT[b.priority] || 2) - (PRIORITY_WEIGHT[a.priority] || 2);
      if (diff !== 0) {
        return diff;
      }
      return b.createdAt - a.createdAt;
    });
  }

  if (sortBy === 'dueDate') {
    return list.sort((a, b) => {
      if (a.dueDate && !b.dueDate) return -1;
      if (!a.dueDate && b.dueDate) return 1;
      if (a.dueDate && b.dueDate) {
        const cmp = a.dueDate.localeCompare(b.dueDate);
        if (cmp !== 0) return cmp;
      }
      return b.createdAt - a.createdAt;
    });
  }

  return list.sort((a, b) => b.createdAt - a.createdAt);
}

export function formatHeaderDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
}
