import { useState, useEffect, useCallback } from 'react';
import { getTodos, createTodo, updateTodo, deleteTodo } from '../services/todoService';

const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  }, []);

  const addTodo = useCallback(async (todoData) => {
    setLoading(true);
    setError(null);
    try {
      const newTodo = await createTodo(todoData);
      setTodos((prev) => [...prev, newTodo]);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to add todo');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const toggleTodo = useCallback(async (id) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    setError(null);
    const previousTodos = [...todos];
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );

    try {
      await updateTodo(id, { completed: !todo.completed });
    } catch (err) {
      setTodos(previousTodos);
      setError(err.response?.data?.message || err.message || 'Failed to toggle todo');
    }
  }, [todos]);

  const removeTodo = useCallback(async (id) => {
    setError(null);
    const previousTodos = [...todos];
    setTodos((prev) => prev.filter((t) => t.id !== id));

    try {
      await deleteTodo(id);
    } catch (err) {
      setTodos(previousTodos);
      setError(err.response?.data?.message || err.message || 'Failed to delete todo');
    }
  }, [todos]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return { todos, loading, error, addTodo, toggleTodo, removeTodo, fetchTodos, setError };
};

export default useTodos;
