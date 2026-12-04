import { useMemo, useState } from 'react';
import {
  MAX_TODO_LENGTH,
  validateTodoTitle,
} from '../utils/todoValidation.js';

function highlight(text, query) {
  const q = query.trim().toLowerCase();
  if (!q) return [{ text, match: false }];

  const lower = text.toLowerCase();
  const idx = lower.indexOf(q);
  if (idx === -1) return [{ text, match: false }];

  return [
    { text: text.slice(0, idx), match: false },
    { text: text.slice(idx, idx + q.length), match: true },
    { text: text.slice(idx + q.length), match: false },
  ];
}

export default function TodoItem({
  todo,
  searchQuery = '',
  onToggle,
  onDelete,
  onEdit,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const [editError, setEditError] = useState('');

  const parts = useMemo(
    () => highlight(todo.text, searchQuery),
    [todo.text, searchQuery]
  );

  const startEditing = () => {
    setDraft(todo.text);
    setEditError('');
    setIsEditing(true);
  };

  const commit = () => {
    const err = validateTodoTitle(draft);
    if (err) {
      setEditError(err);
      return;
    }
    const clean = draft.trim();
    if (clean !== todo.text) onEdit(todo.id, clean);
    setIsEditing(false);
    setEditError('');
  };

  const cancel = () => {
    setDraft(todo.text);
    setEditError('');
    setIsEditing(false);
  };

  return (
    <li className={`todo-item ${todo.completed ? 'is-done' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Отметить "${todo.text}" выполненной`}
      />

      {isEditing ? (
        <div className="todo-edit-wrap">
          <input
            type="text"
            className={`todo-edit-input${editError ? ' is-invalid' : ''}`}
            value={draft}
            autoFocus
            aria-invalid={Boolean(editError)}
            aria-describedby="todo-edit-error"
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commit();
              if (e.key === 'Escape') cancel();
            }}
          />
          <span className="todo-form-meta">
            <span id="todo-edit-error" className="form-error" role="alert">
              {editError}
            </span>
            <span
              className={`char-counter ${
                draft.length > MAX_TODO_LENGTH ? 'is-over' : ''
              }`}
            >
              {draft.length} / {MAX_TODO_LENGTH}
            </span>
          </span>
        </div>
      ) : (
        <span className="todo-text" onDoubleClick={startEditing}>
          {parts.map((p, i) =>
            p.match ? <mark key={i}>{p.text}</mark> : <span key={i}>{p.text}</span>
          )}
        </span>
      )}

      <button type="button" onClick={() => onDelete(todo.id)}>
        Удалить
      </button>
    </li>
  );
}