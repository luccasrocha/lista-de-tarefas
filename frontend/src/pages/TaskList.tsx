import { useEffect, useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import { useAuth } from '../hooks/useAuth';
import { Button, Card, CardHeader, CardContent, Badge } from '@/components/ui';
import type { Task } from '../types/task';

export default function TaskList() {
  const { user } = useAuth();
  const { tasks, loading, error, createTask, updateTask, refresh } = useTasks(user?.id);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      await createTask({ title, description });
      setTitle('');
      setDescription('');
      refresh();
    } catch {
      // erro tratado no hook
    }
  };

  const handleToggle = async (task: Task) => {
    try {
      await updateTask(task.id, { completed: !task.completed });
      refresh();
    } catch {
      // erro tratado
    }
  };

  return (
    <div className="min-h-screen">
      <nav className="bg-primary-600 text-white py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center flex-shrink-0 text-xl font-bold">
            Lista de Tarefas
          </div>
          <div className="flex items-center">
            <Button
              onClick={() => {
                localStorage.removeItem('access_token');
                window.location.href = '/login';
              }}
              className="bg-neutral-600 text-neutral-900 hover:bg-neutral-500"
            >
              Sair
            </Button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Formulário de nova tarefa */}
          <div className="bg-card p-6 rounded-2xl shadow-elevated">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">Nova Tarefa</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Título</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="input w-full"
                  placeholder="Nome da tarefa"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Descrição</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="input w-full"
                  placeholder="Detalhes da tarefa"
                />
              </div>
              <Button type="submit" className="btn-primary w-full">
                Adicionar Tarefa
              </Button>
            </form>
          </div>

          {/* Lista de tarefas */}
          <div>
            {loading && (
              <div className="flex items-center justify-center py-8">
                <div className="w-6 h-0.5 bg-primary-500 rounded-full" />
              </div>
            )}

            {error && (
              <div className="p-6 text-center">
                <div className="text-red-600">
                  <span className="text-sm font-medium">{error}</span>
                </div>
                <div className="mt-4">
                  <Button onClick={() => refresh()}>Tentar novamente</Button>
                </div>
              </div>
            )}

            {!loading && !error && tasks.length > 0 && (
              <div className="space-y-4">
                {tasks.map((task) => (
                  <Card key={task.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-medium">{task.title}</h3>
                        <Badge className={task.completed ? 'bg-green-600' : 'bg-yellow-500'}>
                          {task.completed ? 'Concluída' : 'Pendente'}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {task.description ? (
                        <p className="text-sm text-neutral-700">{task.description}</p>
                      ) : (
                        <p className="text-sm text-neutral-500 italic">Sem descrição</p>
                      )}
                    </CardContent>
                    <div className="px-5 pb-5">
                      <Button
                        onClick={() => handleToggle(task)}
                        variant={task.completed ? 'secondary' : 'primary'}
                        className="w-full"
                      >
                        {task.completed ? 'Reabrir' : 'Marcar como concluída'}
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {!loading && !error && tasks.length === 0 && (
              <div className="p-6 text-center">
                <p className="text-neutral-600">Nenhuma tarefa encontrada</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}