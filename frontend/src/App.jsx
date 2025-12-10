import { useState, useEffect } from 'react';
import { getTodos, createTodo, updateTodo, deleteTodo } from './services/api';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './index.css';

function App() {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchTodos();
    }, []);

    const fetchTodos = async () => {
        try {
            const response = await getTodos();
            setTodos(response.data);
            setError(null);
        } catch (err) {
            console.error("Error fetching todos:", err);
            setError('Failed to fetch todos. Is the backend running?');
        } finally {
            setLoading(false);
        }
    };

    const handleAddTodo = async (newTodo) => {
        try {
            const response = await createTodo(newTodo);
            setTodos([...todos, response.data]);
        } catch (err) {
            console.error("Error creating todo:", err);
            alert('Failed to create todo');
        }
    };

    const handleToggleTodo = async (id, completed) => {
        try {
            const response = await updateTodo(id, { completed });
            setTodos(todos.map((todo) => (todo._id === id ? response.data : todo)));
        } catch (err) {
            console.error("Error updating todo:", err);
            alert('Failed to update todo');
        }
    };

    const handleDeleteTodo = async (id) => {
        try {
            await deleteTodo(id);
            setTodos(todos.filter((todo) => todo._id !== id));
        } catch (err) {
            console.error("Error deleting todo:", err);
            alert('Failed to delete todo');
        }
    };

    return (
        <div className="App">
            <h1>Todo App</h1>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <TodoForm onAdd={handleAddTodo} />
            {loading ? (
                <p>Loading...</p>
            ) : (
                <TodoList
                    todos={todos}
                    onToggle={handleToggleTodo}
                    onDelete={handleDeleteTodo}
                />
            )}
        </div>
    );
}

export default App;
