import { useState } from 'react';

const TodoForm = ({ onAdd }) => {
  const [newTodo, setNewTodo] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const title = newTodo.trim();
    if (!title) return;
    try {
      await onAdd({ title });
      setNewTodo('');
    } catch {
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="What needs to be done?"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        maxLength={100}
      />
      <button type="submit" className="todo-add-btn" disabled={!newTodo.trim()}>
        Add
      </button>
    </form>
  );
};

export default TodoForm;
