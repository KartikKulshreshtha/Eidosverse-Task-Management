import { useEffect, useRef, useState } from 'react';
import { CalendarIcon, CheckIcon, CloseIcon, EditIcon, TrashIcon } from './Icons';
import { useTasks } from '../hooks/useTasks';
import {
  CATEGORIES,
  MAX_TITLE_LENGTH,
  PRIORITIES,
  formatDueDate,
  validateTaskTitle,
} from '../utils/taskUtils';
import styles from './TaskItem.module.css';

export function TaskItem({ task }) {
  const { toggleTask, deleteTask, updateTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [draftPriority, setDraftPriority] = useState(task.priority);
  const [draftCategory, setDraftCategory] = useState(task.category);
  const [draftDueDate, setDraftDueDate] = useState(task.dueDate);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const startEditing = () => {
    setDraftTitle(task.title);
    setDraftPriority(task.priority);
    setDraftCategory(task.category);
    setDraftDueDate(task.dueDate);
    setError('');
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setIsEditing(false);
    setError('');
  };

  const handleSave = (event) => {
    event.preventDefault();
    const validationError = validateTaskTitle(draftTitle);
    if (validationError) {
      setError(validationError);
      return;
    }

    updateTask({
      id: task.id,
      title: draftTitle,
      priority: draftPriority,
      category: draftCategory,
      dueDate: draftDueDate,
    });
    setIsEditing(false);
    setError('');
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      cancelEditing();
    }
  };

  if (isEditing) {
    return (
      <li className={styles.item}>
        <form className={styles.editForm} onSubmit={handleSave} onKeyDown={handleKeyDown} noValidate>
          <input
            ref={inputRef}
            type="text"
            value={draftTitle}
            onChange={(event) => {
              setDraftTitle(event.target.value);
              if (error) setError('');
            }}
            aria-label="Edit task title"
            aria-invalid={Boolean(error)}
            maxLength={MAX_TITLE_LENGTH + 20}
            className={`${styles.editInput} ${error ? styles.inputError : ''}`}
          />

          {error && (
            <p className={styles.errorText} role="alert">
              {error}
            </p>
          )}

          <div className={styles.editFooter}>
            <div className={styles.editFields}>
              <select
                aria-label="Edit priority"
                value={draftPriority}
                onChange={(event) => setDraftPriority(event.target.value)}
                className={styles.smallSelect}
              >
                {PRIORITIES.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <select
                aria-label="Edit category"
                value={draftCategory}
                onChange={(event) => setDraftCategory(event.target.value)}
                className={styles.smallSelect}
              >
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <input
                type="date"
                aria-label="Edit due date"
                value={draftDueDate}
                onChange={(event) => setDraftDueDate(event.target.value)}
                className={styles.smallDate}
              />
            </div>

            <div className={styles.editActions}>
              <button type="button" onClick={cancelEditing} className={styles.cancelButton}>
                <CloseIcon size={14} />
                <span>Cancel</span>
              </button>
              <button type="submit" className={styles.saveButton}>
                <CheckIcon size={14} />
                <span>Save</span>
              </button>
            </div>
          </div>
        </form>
      </li>
    );
  }

  const dueInfo = formatDueDate(task.dueDate);
  const isOverdue = Boolean(dueInfo && dueInfo.isOverdue && !task.completed);

  return (
    <li className={`${styles.item} ${task.completed ? styles.completedItem : ''}`}>
      <button
        type="button"
        onClick={() => toggleTask(task.id)}
        className={`${styles.checkbox} ${task.completed ? styles.checked : ''}`}
        aria-label={task.completed ? `Mark "${task.title}" as active` : `Mark "${task.title}" as complete`}
        aria-pressed={task.completed}
      >
        {task.completed && <CheckIcon size={13} strokeWidth={2.75} />}
      </button>

      <div className={styles.body} onDoubleClick={startEditing}>
        <p className={`${styles.title} ${task.completed ? styles.completedTitle : ''}`}>
          {task.title}
        </p>

        <div className={styles.meta}>
          <span className={`${styles.priority} ${styles[`priority_${task.priority}`]}`}>
            {task.priority}
          </span>
          <span className={styles.category}>{task.category}</span>
          {dueInfo && (
            <span
              className={`${styles.dueDate} ${isOverdue ? styles.overdue : ''} ${
                dueInfo.isToday && !task.completed ? styles.dueToday : ''
              }`}
            >
              <CalendarIcon size={12} />
              <span>{dueInfo.label}</span>
            </span>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          onClick={startEditing}
          className={styles.iconButton}
          aria-label={`Edit "${task.title}"`}
          title="Edit"
        >
          <EditIcon size={15} />
        </button>
        <button
          type="button"
          onClick={() => deleteTask(task.id)}
          className={`${styles.iconButton} ${styles.deleteButton}`}
          aria-label={`Delete "${task.title}"`}
          title="Delete"
        >
          <TrashIcon size={15} />
        </button>
      </div>
    </li>
  );
}
