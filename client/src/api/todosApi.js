// Pre-wired fetch helpers for the TODO REST API. You shouldn't need to edit
// this file — call these from your Redux thunks in features/todos/todosSlice.js.

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const handleResponse = async (res) => {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed with status ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
};

export const fetchTodos = () => {
  return fetch(`${BASE_URL}/todos`).then(handleResponse);
};

export const createTodo = (text) => {
  return fetch(`${BASE_URL}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  }).then(handleResponse);
};

export const updateTodoCompleted = (id, completed) => {
  return fetch(`${BASE_URL}/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed }),
  }).then(handleResponse);
};
