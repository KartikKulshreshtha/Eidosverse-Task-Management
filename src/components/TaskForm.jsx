import { useState } from 'react';
import { PlusIcon } from './Icons';
import { useTasks } from '../hooks/useTasks';
import { CATEGORIES, MAX_TITLE_LENGTH, PRIORITIES, validateTaskTitle } from '../utils/taskUtils';
import styles from './TaskForm.module.css';

export function TaskForm() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('Personal');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationError = validateTaskTitle(title);
    if (validationError) {
      setError(validationError);
      return;
    }

    addTask({ title, priority, category, dueDate });
    setTitle('');
    setDueDate('');
    setPriority('medium');
    setError('');
  };

  const handleTitleChange = (event) => {
    setTitle(event.target.value);
    if (error) {
      setError('');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.primaryRow}>
        <input
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="Add a new task..."
          aria-label="Task title"
          aria-invalid={Boolean(error)}
          maxLength={MAX_TITLE_LENGTH + 20}
          className={`${styles.input} ${error ? styles.inputError : ''}`}
        />
        <button type="submit" className={styles.addButton}>
          <PlusIcon size={16} />
          <span>Add</span>
        </button>
      </div>

      {error && (
        <p className={styles.errorText} role="alert">
          {error}
        </p>
      )}

      <div className={styles.metaRow}>
        <label className={styles.field}>
          <span className={styles.label}>Priority</span>
          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            className={styles.select}
          >
            {PRIORITIES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className={styles.select}
          >
            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Due date</span>
          <input
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            className={styles.dateInput}
          />
        </label>
      </div>
    </form>
  );
}
