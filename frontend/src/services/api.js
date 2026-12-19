import axios from 'axios';
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';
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
    async login(email, password) {
        const { data } = await api.post('/auth/login', { email, password });
        localStorage.setItem('access_token', data.access_token);
        return data;
    },
    async register(email, password) {
        const { data } = await api.post('/auth/register', { email, password });
        return data;
    },
    logout() {
        localStorage.removeItem('access_token');
    },
    getToken() {
        return localStorage.getItem('access_token');
    },
};
export const taskService = {
    async getAll(userId) {
        const { data } = await api.get('/tasks', { params: { userId } });
        return data;
    },
    async create(dto) {
        const { data } = await api.post('/tasks', dto);
        return data;
    },
    async update(id, dto) {
        const { data } = await api.put(`/tasks/${id}`, dto);
        return data;
    },
    async delete(id) {
        await api.delete(`/tasks/${id}`);
    },
};
export default api;
