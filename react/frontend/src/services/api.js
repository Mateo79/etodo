const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// AUTH
export const loginUser = async (email, password) => {
  const res = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();

  if (!res.ok) throw new Error(data.msg || 'Invalid credentials');
  return data.token;
};

export const registerUser = async ({ email, name, firstname, password }) => {
  const res = await fetch(`${API_BASE}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, name, firstname, password })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.msg || 'Registration failed');
  return data.token;
};

// TODOS
export const fetchUserTodos = async () => {
  const res = await fetch(`${API_BASE}/user/todos`, {
    headers: getAuthHeader()
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.msg || 'Failed to load todos');
  return data;
};

//créer une todo
export const createTodo = async (todoData) => {
  const res = await fetch(`${API_BASE}/todos`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      ...getAuthHeader()
    },
    body: JSON.stringify(todoData)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.msg || 'Failed to create todo');
  return data;
};
