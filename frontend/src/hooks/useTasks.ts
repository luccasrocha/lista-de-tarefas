import { useState, useCallback, useEffect } from 'react';
import { taskService } from '../services/api';
import type { Task, CreateTaskDto, UpdateTaskDto, TaskFilter } from '../types/task';

export function useTasks(userId?: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const loadTasks = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await taskService.getAll(userId);
      setTasks(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao carregar tarefas');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const refresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  const createTask = useCallback(async (dto: CreateTaskDto) => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskService.create(dto);
      setTasks((prev) => [data, ...prev]);
      return data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Erro ao criar tarefa';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateTask = useCallback(async (id: string, dto: UpdateTaskDto) => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskService.update(id, dto);
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? data : t))
      );
      return data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Erro ao atualizar tarefa';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await taskService.delete(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Erro ao excluir tarefa';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const filtered = (filter: TaskFilter) => {
    if (filter === 'active') return tasks.filter((t) => !t.completed);
    if (filter === 'completed') return tasks.filter((t) => t.completed);
    return tasks;
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    active: tasks.filter((t) => !t.completed).length,
  };

  return {
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    deleteTask,
    refresh,
    refreshKey,
    filtered,
    stats,
  };
}
