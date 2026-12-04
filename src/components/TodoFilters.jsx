const FILTERS = [
  { key: 'all', label: 'Все' },
  { key: 'active', label: 'Активные' },
  { key: 'completed', label: 'Выполненные' },
];

export default function TodoFilters({
  filter,
  onChange,
  activeCount,
  onClearCompleted,
  hasCompleted,
}) {
  return (
    <div className="todo-filters">
      <div className="todo-filters__buttons">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className={filter === f.key ? 'is-active' : ''}
            onClick={() => onChange(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="todo-filters__meta">
        <span>Активных: {activeCount}</span>
        {hasCompleted && (
          <button type="button" onClick={onClearCompleted}>
            Очистить выполненные
          </button>
        )}
      </div>
    </div>
  );
}