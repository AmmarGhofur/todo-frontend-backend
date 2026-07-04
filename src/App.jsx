import { useState } from 'react';
import useTodos from './hooks/useTodos';
import TodoForm from './components/TodoForm';
import TodoFilter from './components/TodoFilter';
import TodoList from './components/TodoList';
import Loading from './components/Loading';
import ErrorMessage from './components/ErrorMessage';
import './styles/App.css';

function App() {
  const { todos, loading, error, addTodo, toggleTodo, removeTodo, fetchTodos, setError } = useTodos();
  const [filter, setFilter] = useState('all');

  return (
    <div className="app">
      <div className="container">
        <h1 className="app-title">Todo App</h1>

        <TodoForm onAdd={addTodo} />
        <TodoFilter filter={filter} onFilterChange={setFilter} />

        <ErrorMessage message={error} onRetry={() => { setError(null); fetchTodos(); }} />

        {loading && <Loading />}

        {!loading && (
          <TodoList
            todos={todos}
            filter={filter}
            onToggle={toggleTodo}
            onDelete={removeTodo}
          />
        )}
      </div>
    </div>
  );
}

export default App;
