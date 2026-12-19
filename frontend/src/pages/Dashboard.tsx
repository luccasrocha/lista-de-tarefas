import { useEffect, useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import { useAuth } from '../hooks/useAuth';
import { Task } from '../types/task';
import { Card, CardHeader, CardContent, CardFooter, Button, Badge, Input, Label, InputGroup, Spacer } from '@/components/ui';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user, loading, error } = useAuth();
  const navigate = useNavigate();
  const { tasks, loading: tasksLoading, error: tasksError, refresh } = useTasks(user?.id);

  useEffect(() => {
    if (user) {
      refresh();
    }
  }, [user, refresh]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <div className="w-8 h-0.5 bg-primary-500 rounded-full" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center">
        <div className="text-red-600">
          <span className="text-sm font-medium">{error}</span>
        </div>
        <div className="mt-4">
          <Button onClick={() => navigate('/login')}>Entrar</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <nav className="bg-primary-600 text-white py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center flex-shrink-0 text-xl font-bold">
            Lista de Tarefas
          </div>
          <div className="flex items-center">
            <Button onClick={() => navigate('/register')} className="bg-neutral-600 text-neutral-900 hover:bg-neutral-500">
              Cadastrar
            </Button>
            {user && (
              <Button onClick={() => navigate('/tasks')} className="ml-4 bg-white text-neutral-900 hover:bg-neutral-50">
                Entrar
              </Button>
            )}
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-1/2">
            {/* Área principal */}
            {tasksLoading && (
              <div className="flex items-center justify-center py-8">
                <div className="w-6 h-0.5 bg-primary-500 rounded-full" />
              </div>
            )}

            {tasksError && (
              <div className="p-6 text-center">
                <div className="text-red-600">
                  <span className="text-sm font-medium">{tasksError}</span>
                </div>
                <div className="mt-4">
                  <Button onClick={() => refresh()}>Tentar novamente</Button>
                </div>
              </div>
            )}

            {!tasksLoading && !tasksError && tasks.length > 0 && (
              <div className="space-y-6">
                {tasks.map((task) => (
                  <Card key={task.id} className="border-none">
                    <CardHeader>
                      <h3 className="text-lg font-medium">{task.title}</h3>
                      <Badge className="text-xs">{task.completed ? 'Concluída' : 'Pendente'}</Badge>
                    </CardHeader>
                    <CardContent>
                      {task.description ? (
                        <p className="text-sm text-neutral-700">{task.description}</p>
                      ) : (
                        <p className="text-sm text-neutral-500 italic">Sem descrição</p>
                      )}
                    </CardContent>
                    <CardFooter className="flex justify-between items-center">
                      {task.completed && (
                        <Badge className="bg-green-500 text-green-600">{task.completed ? '✓' : 'Concluída'}</Badge>
                      )}
                      <div className="flex gap-2">
                        <Button
                          onClick={() => navigate(`/tasks/${task.id}`)}
                          className="btn-primary"
                        >
                          Editar
                        </Button>
                        {task.completed ? (
                          <Badge className="bg-green-600 text-green-600">{task.completed ? '✓' : 'Concluída'}</Badge>
                        ) : (
                          <Button
                            onClick={() => navigate(`/tasks/${task.id}`)}
                            className="btn-primary"
                          >
                            Concluir
                          </Button>
                        )}
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}

            {!tasksLoading && !tasksError && tasks.length === 0 && (
              <div className="p-6 text-center">
                <p className="text-neutral-600">Nenhuma tarefa encontrada</p>
                <div className="mt-4">
                  <Button onClick={() => navigate('/register')} className="bg-neutral-600 text-neutral-900 hover:bg-neutral-500">
                    Cadastre-se
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="w-full md:w-1/2">
            {/* Área de cadastro */}
            <div className="bg-card p-6 rounded-xl shadow-card">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">Criar Nova Tarefa</h2>
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="mb-4">
                  <Label htmlFor="title" className="block text-sm font-medium text-neutral-700">
                    Título
                  </Label>
                  <Input
                    id="title"
                    type="text"
                    className="input w-full"
                    placeholder="Nome da tarefa"
                  />
                </div>
                <div className="mb-4">
                  <Label htmlFor="description" className="block text-sm font-medium text-neutral-700">
                    Descrição
                  </Label>
                  <Input
                    id="description"
                    type="text"
                    className="input w-full"
                    placeholder="Detalhes da tarefa"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Button type="submit" className="btn-primary w-full">
                    Salvar
                  </Button>
                  <Button
                    type="button"
                    onClick={() => navigate('/login')}
                    className="btn-ghost"
                  >
                    Entrar
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}