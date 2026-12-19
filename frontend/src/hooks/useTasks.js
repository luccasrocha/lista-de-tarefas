import { useState, useCallback, useEffect } from 'react';
import { taskService } from '../services/api';
export function useTasks(userId) {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [refresh, setRefresh] = useState(0);
    const loadTasks = useCallback(async () => {
        if (!userId)
            return;
        setLoading(true);
        setError(null);
        try {
            const data = await taskService.getAll(userId);
            setTasks(data);
        }
        catch (err) {
            setError(err.response?.data?.message || 'Erro ao carregar tarefas');
        }
        finally {
            setLoading(false);
        }
    }, [userId]);
    const refreshTasks = useCallback(() => {
        setRefresh((r) => r + 1);
    }, []);
    useEffect(() => {
        loadTasks();
        return () => { };
    }, [loadTasks]);
    const createTask = useCallback(async (dto) => {
        setLoading(true);
        setError(null);
        try {
            const data = await taskService.create(dto);
            setTasks((prev) => [...prev, data]);
            return data;
        }
        catch (err) {
            setError(err.response?.data?.message || 'Erro ao criar tarefa');
            throw err;
        }
        finally {
            setLoading(false);
        }
    }, []);
    const updateTask = useCallback(async (id, dto) => {
        setLoading(true);
        setError(null);
        try {
            const data = await taskService.update(id, dto);
            setTasks((prev) => prev.map((t) => (t.id === id ? data : t)));
            return data;
        }
        catch (err) {
            setError(err.response?.data?.message || 'Erro ao atualizar tarefa');
            throw err;
        }
        finally {
            setLoading(false);
        }
    }, []);
    const deleteTask = useCallback(async (id) => {
        setLoading(true);
        setError(null);
        try {
            await taskService.delete(id);
            setTasks((prev) => prev.filter((t) => t.id !== id));
        }
        catch (err) {
            setError(err.response?.data?.message || 'Erro ao excluir tarefa');
            throw err;
        }
        finally {
            setLoading(false);
        }
    }, []);
    return {
        tasks,
        loading,
        error,
        createTask,
        updateTask,
        deleteTask,
        refreshTasks,
        refresh: refreshTasks,
        key: refresh,
    };
}
