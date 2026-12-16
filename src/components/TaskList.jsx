import { useTasks } from '../hooks/useTasks';
import { TaskItem } from './TaskItem';
import styles from './TaskList.module.css';

export function TaskList() {
  const {
    tasks,
    visibleTasks,
    counts,
    statusFilter,
    categoryFilter,
    clearCompleted,
    resetFilters,
  } = useTasks();

  const hasFiltersActive = statusFilter !== 'all' || categoryFilter !== 'all';

  if (tasks.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p className={styles.emptyTitle}>No tasks yet</p>
        <p className={styles.emptyText}>Add a task above to start tracking your work.</p>
      </div>
    );
  }

  if (visibleTasks.length === 0) {
    let message = 'No tasks match the current filters.';
    if (categoryFilter === 'all' && statusFilter === 'active') {
      message = 'All tasks are completed.';
    } else if (categoryFilter === 'all' && statusFilter === 'completed') {
      message = 'No completed tasks yet.';
    }

    return (
      <div className={styles.emptyState}>
        <p className={styles.emptyTitle}>{message}</p>
        {hasFiltersActive && (
          <button type="button" onClick={resetFilters} className={styles.resetButton}>
            Show all tasks
          </button>
        )}
      </div>
    );
  }

  return (
    <section aria-label="Task list">
      <div className={styles.card}>
        <ul className={styles.list}>
          {visibleTasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      </div>

      <div className={styles.footer}>
        <span>
          {counts.active} {counts.active === 1 ? 'task' : 'tasks'} left
        </span>
        {counts.completed > 0 && (
          <button type="button" onClick={clearCompleted} className={styles.clearButton}>
            Clear completed ({counts.completed})
          </button>
        )}
      </div>
    </section>
  );
}
