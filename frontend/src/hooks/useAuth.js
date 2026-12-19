import { useState, useCallback } from 'react';
import { authService } from '../services/api';
export function useAuth() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const login = useCallback(async (email, password) => {
        setLoading(true);
        setError(null);
        try {
            const data = await authService.login(email, password);
            setUser(data.user);
            return data;
        }
        catch (err) {
            setError(err.response?.data?.message || 'Erro ao fazer login');
            throw err;
        }
        finally {
            setLoading(false);
        }
    }, []);
    const register = useCallback(async (email, password) => {
        setLoading(true);
        setError(null);
        try {
            const data = await authService.register(email, password);
            return data;
        }
        catch (err) {
            setError(err.response?.data?.message || 'Erro ao cadastrar');
            throw err;
        }
        finally {
            setLoading(false);
        }
    }, []);
    const logout = useCallback(() => {
        authService.logout();
        setUser(null);
    }, []);
    return { user, loading, error, login, register, logout, isAuthenticated: !!user };
}
