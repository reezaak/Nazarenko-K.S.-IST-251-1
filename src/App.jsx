import { useMemo, useState, useEffect, useCallback } from 'react';
import { useTodos } from './context/TodoContext.jsx';
import { useDebounce } from './hooks/useDebounce.js';
import { searchTodos } from './api/todosApi.js';
import TodoForm from './components/TodoForm.jsx';
import TodoSearch from './components/TodoSearch.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoList from './components/TodoList.jsx';
import './App.css';

export default function App() {
  const {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
  } = useTodos();

  const [filter, setFilter] = useState('all');


  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  const trimmedQuery = searchQuery.trim();
  const debouncedQuery = useDebounce(trimmedQuery, 300);

  useEffect(() => {
    if (!debouncedQuery) {
      setSearchResults(null);
      setIsSearching(false);
      setSearchError('');
      return undefined;
    }

    const controller = new AbortController();
    setIsSearching(true);
    setSearchError('');

    searchTodos(debouncedQuery, { signal: controller.signal })
      .then((matched) => {
        setSearchResults(matched);
        setIsSearching(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setSearchError(err.message || 'Не удалось выполнить поиск задач');
        setIsSearching(false);
      });

    return () => controller.abort();
  }, [debouncedQuery]);

  const isSearchActive = Boolean(trimmedQuery) && Boolean(debouncedQuery);


  const visibleBaseTodos = useMemo(() => {
    if (!isSearchActive || searchResults === null) return todos;
    const todosById = new Map(todos.map((t) => [t.id, t]));
    return searchResults.map((item) => todosById.get(item.id)).filter(Boolean);
  }, [isSearchActive, searchResults, todos]);

 
  const filteredTodos = useMemo(() => {
    if (filter === 'active')
      return visibleBaseTodos.filter((t) => !t.completed);
    if (filter === 'completed')
      return visibleBaseTodos.filter((t) => t.completed);
    return visibleBaseTodos;
  }, [visibleBaseTodos, filter]);

  const activeCount = todos.filter((t) => !t.completed).length;
  const hasCompleted = todos.some((t) => t.completed);

  const handleHistoryPick = useCallback((q) => {
    setSearchQuery(q);
  }, []);

  return (
    <main className="app">
      <h1>Todo-лист</h1>

      <TodoForm onAdd={addTodo} />

      <TodoSearch
        value={searchQuery}
        onChange={setSearchQuery}
        isSearching={isSearching}
        foundCount={isSearchActive ? visibleBaseTodos.length : null}
        totalCount={todos.length}
        onHistoryPick={handleHistoryPick}
      />

      <TodoFilters
        filter={filter}
        onChange={setFilter}
        activeCount={activeCount}
        onClearCompleted={clearCompleted}
        hasCompleted={hasCompleted}
      />

      <TodoList
        todos={filteredTodos}
        totalCount={todos.length}
        filter={filter}
        isSearchActive={isSearchActive}
        searchError={searchError}
        searchQuery={trimmedQuery}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </main>
  );
}