import { useMemo, useState } from 'react';
import { useTodos } from './context/TodoContext.jsx';
import TodoForm from './components/TodoForm.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoList from './components/TodoList.jsx';

export default function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted } =
    useTodos();
  const [filter, setFilter] = useState('all');

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <main className="app">
      <h1>Todo-лист</h1>

      <TodoForm onAdd={addTodo} />

      <TodoFilters
        filter={filter}
        onChange={setFilter}
        activeCount={activeCount}
        onClearCompleted={clearCompleted}
        hasCompleted={todos.some((t) => t.completed)}
      />

      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </main>
  );
}