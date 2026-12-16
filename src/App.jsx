import { CloseIcon } from './components/Icons';
import { FilterBar } from './components/FilterBar';
import { Header } from './components/Header';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { TaskProvider } from './context/TaskProvider';
import { useTasks } from './hooks/useTasks';
import { useTheme } from './hooks/useTheme';
import styles from './App.module.css';

function TaskBoard() {
  const { theme, toggleTheme } = useTheme();
  const { storageError, dismissStorageError } = useTasks();

  return (
    <div className={styles.page}>
      <main className={styles.container}>
        <Header theme={theme} onToggleTheme={toggleTheme} />

        {storageError && (
          <div className={styles.alert} role="alert">
            <span>{storageError}</span>
            <button
              type="button"
              onClick={dismissStorageError}
              className={styles.alertClose}
              aria-label="Dismiss warning"
            >
              <CloseIcon size={14} />
            </button>
          </div>
        )}

        <TaskForm />
        <FilterBar />
        <TaskList />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <TaskBoard />
    </TaskProvider>
  );
}
