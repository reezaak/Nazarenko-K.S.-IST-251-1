import TodoItem from './TodoItem.jsx';

const EMPTY_MESSAGES = {
  all: 'Задач пока нет',
  active: 'Активных задач нет',
  completed: 'Выполненных задач нет',
};

export default function TodoList({
  todos,
  totalCount,
  filter,
  isSearchActive,
  searchError,
  searchQuery,
  onToggle,
  onDelete,
  onEdit,
}) {
  if (searchError) {
    return (
      <p className="empty-state error-state" role="alert">
        {searchError}
      </p>
    );
  }

  if (todos.length === 0) {
    if (isSearchActive) {
      return (
        <p className="empty-state">
          По вашему запросу задачи не найдены
        </p>
      );
    }
    const message =
      totalCount === 0
        ? EMPTY_MESSAGES.all
        : EMPTY_MESSAGES[filter] ?? EMPTY_MESSAGES.all;
    return <p className="empty-state">{message}</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          searchQuery={isSearchActive ? searchQuery : ''}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}