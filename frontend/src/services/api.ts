import axios from 'axios';

const API_BASE = (import.meta as any).env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('access_token');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

export const authService = {
  async login(email: string, password: string) {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('access_token', data.access_token);
    return data;
  },

  async register(email: string, password: string) {
    const { data } = await api.post('/auth/register', { email, password });
    return data;
  },

  logout() {
    localStorage.removeItem('access_token');
  },

  getToken(): string | null {
    return localStorage.getItem('access_token');
  },
};

export const taskService = {
  async getAll(userId: string) {
    const { data } = await api.get('/tasks', { params: { userId } });
    return data;
  },

  async create(dto: any) {
    const { data } = await api.post('/tasks', dto);
    return data;
  },

  async update(id: string, dto: any) {
    const { data } = await api.put(`/tasks/${id}`, dto);
    return data;
  },

  async delete(id: string) {
    await api.delete(`/tasks/${id}`);
  },
};

export default api;
