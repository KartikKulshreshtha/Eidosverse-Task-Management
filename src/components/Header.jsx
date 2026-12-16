import { MoonIcon, SunIcon } from './Icons';
import { formatHeaderDate } from '../utils/taskUtils';
import styles from './Header.module.css';

export function Header({ theme, onToggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <header className={styles.header}>
      <div>
        <h1 className={styles.title}>Tasks</h1>
        <p className={styles.date}>{formatHeaderDate()}</p>
      </div>
      <button
        type="button"
        className={styles.themeButton}
        onClick={onToggleTheme}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Light mode' : 'Dark mode'}
      >
        {isDark ? <SunIcon size={16} /> : <MoonIcon size={16} />}
        <span>{isDark ? 'Light' : 'Dark'}</span>
      </button>
    </header>
  );
}
