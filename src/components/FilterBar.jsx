import { useTasks } from '../hooks/useTasks';
import { CATEGORIES } from '../utils/taskUtils';
import styles from './FilterBar.module.css';

const STATUS_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export function FilterBar() {
  const {
    counts,
    statusFilter,
    setStatusFilter,
    categoryFilter,
    setCategoryFilter,
    sortBy,
    setSortBy,
  } = useTasks();

  return (
    <div className={styles.bar}>
      <div className={styles.tabs} role="tablist" aria-label="Filter tasks by status">
        {STATUS_OPTIONS.map((tab) => {
          const isActive = statusFilter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setStatusFilter(tab.value)}
              className={`${styles.tab} ${isActive ? styles.activeTab : ''}`}
            >
              <span>{tab.label}</span>
              <span className={styles.count}>{counts[tab.value]}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.controls}>
        <select
          aria-label="Filter by category"
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
          className={styles.select}
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort tasks"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          className={styles.select}
        >
          <option value="newest">Sort: Newest</option>
          <option value="dueDate">Sort: Due date</option>
          <option value="priority">Sort: Priority</option>
        </select>
      </div>
    </div>
  );
}
