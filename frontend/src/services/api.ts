import axios from 'axios';
import type { Task, CreateTaskDto, UpdateTaskDto, AuthResponse } from '../types/task';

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

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('access_token', data.access_token);
    return data;
  },

  async register(email: string, password: string): Promise<{ id: string; email: string }> {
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
  async getAll(userId: string): Promise<Task[]> {
    const { data } = await api.get('/tasks', { params: { userId } });
    return data;
  },

  async create(dto: CreateTaskDto): Promise<Task> {
    const { data } = await api.post('/tasks', dto);
    return data;
  },

  async update(id: string, dto: UpdateTaskDto): Promise<Task> {
    const { data } = await api.put(`/tasks/${id}`, dto);
    return data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/tasks/${id}`);
  },
};

export default api;