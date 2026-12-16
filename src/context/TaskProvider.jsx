import { useMemo, useState } from 'react';
import { createTaskId, loadTasks, saveTasks, sortTasks } from '../utils/taskUtils';
import { TaskContext } from './taskContext';

function taskReducer(state, action) {
  switch (action.type) {
    case 'ADD_TASK': {
      const nextTask = {
        id: createTaskId(),
        title: action.payload.title.trim(),
        completed: false,
        priority: action.payload.priority || 'medium',
        category: action.payload.category || 'Personal',
        dueDate: action.payload.dueDate || '',
        createdAt: Date.now(),
      };
      return [nextTask, ...state];
    }
    case 'TOGGLE_TASK':
      return state.map((task) =>
        task.id === action.payload ? { ...task, completed: !task.completed } : task
      );
    case 'DELETE_TASK':
      return state.filter((task) => task.id !== action.payload);
    case 'UPDATE_TASK':
      return state.map((task) =>
        task.id === action.payload.id
          ? {
              ...task,
              title: action.payload.title.trim(),
              priority: action.payload.priority,
              category: action.payload.category,
              dueDate: action.payload.dueDate,
            }
          : task
      );
    case 'CLEAR_COMPLETED':
      return state.filter((task) => !task.completed);
    default:
      return state;
  }
}

export function TaskProvider({ children }) {
  const [initialData] = useState(() => loadTasks());
  const [tasks, setTasks] = useState(initialData.tasks);
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [storageError, setStorageError] = useState(initialData.error);

  const runAction = (action) => {
    const nextTasks = taskReducer(tasks, action);
    setTasks(nextTasks);
    const saveError = saveTasks(nextTasks);
    setStorageError(saveError);
  };

  const counts = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;
    return {
      all: tasks.length,
      active: tasks.length - completed,
      completed,
    };
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    const filtered = tasks.filter((task) => {
      if (statusFilter === 'active' && task.completed) return false;
      if (statusFilter === 'completed' && !task.completed) return false;
      if (categoryFilter !== 'all' && task.category !== categoryFilter) return false;
      return true;
    });
    return sortTasks(filtered, sortBy);
  }, [tasks, statusFilter, categoryFilter, sortBy]);

  const addTask = (payload) => runAction({ type: 'ADD_TASK', payload });
  const toggleTask = (id) => runAction({ type: 'TOGGLE_TASK', payload: id });
  const deleteTask = (id) => runAction({ type: 'DELETE_TASK', payload: id });
  const updateTask = (payload) => runAction({ type: 'UPDATE_TASK', payload });
  const clearCompleted = () => runAction({ type: 'CLEAR_COMPLETED' });

  const resetFilters = () => {
    setStatusFilter('all');
    setCategoryFilter('all');
  };

  const value = {
    tasks,
    visibleTasks,
    counts,
    statusFilter,
    setStatusFilter,
    categoryFilter,
    setCategoryFilter,
    sortBy,
    setSortBy,
    storageError,
    dismissStorageError: () => setStorageError(''),
    addTask,
    toggleTask,
    deleteTask,
    updateTask,
    clearCompleted,
    resetFilters,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}
