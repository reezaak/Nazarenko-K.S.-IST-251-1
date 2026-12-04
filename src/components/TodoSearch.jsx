import { useEffect, useRef, useState } from 'react';

const HISTORY_KEY = 'searchHistory';
const MAX_HISTORY = 5;

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function TodoSearch({
  value,
  onChange,
  isSearching,
  foundCount,
  totalCount,
  onHistoryPick, 
}) {
  const inputRef = useRef(null);
  const [history, setHistory] = useState(loadHistory);

  
  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  const pushHistory = (q) => {
    const clean = q.trim();
    if (!clean) return;
    setHistory((prev) => {
      const withoutDup = prev.filter((item) => item !== clean);
      return [clean, ...withoutDup].slice(0, MAX_HISTORY);
    });
  };

  const handleChange = (e) => {
    onChange(e.target.value);
  };

  const handleClear = () => {
    onChange('');
    inputRef.current?.focus(); 
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onChange('');
    }
    if (e.key === 'Enter' && value.trim()) {
      pushHistory(value); 
    }
  };

  const pickFromHistory = (q) => {
    onChange(q);
    onHistoryPick?.(q);
    pushHistory(q);
    inputRef.current?.focus();
  };

  const clearHistory = () => setHistory([]);

  return (
    <div className="todo-search-block">
      <div className="todo-search">
        <div className="todo-search-field">
          <input
            ref={inputRef}
            type="search"
            className="todo-search-input"
            value={value}
            placeholder="Поиск по задачам…"
            aria-label="Поиск по задачам"
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onBlur={() => value.trim() && pushHistory(value)}
          />
          {isSearching && (
            <span className="search-status" aria-live="polite">
              Поиск...
            </span>
          )}
        </div>
        {value !== '' && (
          <button type="button" onClick={handleClear}>
            Очистить
          </button>
        )}
      </div>

      {value && foundCount !== null && (
        <p className="search-summary">
          Найдено: {foundCount} из {totalCount}
        </p>
      )}

      {history.length > 0 && (
        <div className="search-history" aria-label="История поиска">
          {history.map((q) => (
            <button
              key={q}
              type="button"
              className="search-history__tag"
              onClick={() => pickFromHistory(q)}
            >
              {q}
            </button>
          ))}
          <button
            type="button"
            className="search-history__clear"
            onClick={clearHistory}
          >
            Очистить историю
          </button>
        </div>
      )}
    </div>
  );
}