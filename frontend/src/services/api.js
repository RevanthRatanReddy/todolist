import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
    baseURL: `${API_URL}/todos`,
});

export const getTodos = () => api.get('/');
export const createTodo = (todo) => api.post('/', todo);
export const updateTodo = (id, todo) => api.patch(`/${id}`, todo);
export const deleteTodo = (id) => api.delete(`/${id}`);

export default api;
