import { useMemo } from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, filter, onToggle, onDelete }) => {
  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  if (todos.length === 0) {
    return <p className="empty-state">No todos yet. Add one above!</p>;
  }

  if (filteredTodos.length === 0) {
    return <p className="empty-state">No {filter} todos.</p>;
  }

  return (
    <ul className="todo-list">
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
};

export default TodoList;
