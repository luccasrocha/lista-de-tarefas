import { useState, useEffect } from 'react';
import { useTasks } from '@/hooks/useTasks';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import type { Task } from '@/types/task';
import { toast } from 'sonner';
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  Button,
  Badge,
  Input,
  Label,
  Spinner,
} from '@/components/ui';
import {
  CheckCircle2,
  Clock,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit3,
  ChevronRight,
  AlertCircle,
} from 'lucide-react';
import type { TaskFilter } from '@/types/task';

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { tasks, loading, error, createTask, updateTask, deleteTask, stats, refresh } =
    useTasks(user?.id);

  const [filter, setFilter] = useState<TaskFilter>('all');
  const [search, setSearch] = useState('');
  const [openCreate, setOpenCreate] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/login');
    }
  }, [authLoading, user, navigate]);

  const visibleTasks = tasks
    .filter((t) => {
      if (filter === 'active') return !t.completed;
      if (filter === 'completed') return t.completed;
      return true;
    })
    .filter((t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      (t.description && t.description.toLowerCase().includes(search.toLowerCase()))
    )
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;
    try {
      await createTask({ title: formTitle, description: formDesc });
      setFormTitle('');
      setFormDesc('');
      setOpenCreate(false);
      toast.success('Tarefa criada com sucesso');
    } catch {
      // erro tratado no hook/sonner
    }
  };

  const handleToggle = async (task: Task) => {
    try {
      await updateTask(task.id, { completed: !task.completed });
      toast.success(
        task.completed ? 'Tarefa reaberta' : 'Tarefa concluída'
      );
    } catch {
      // erro tratado
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Tem certeza que deseja excluir esta tarefa?')) return;
    try {
      await deleteTask(id);
      toast.success('Tarefa excluída');
    } catch {
      // erro tratado
    }
  };

  if (authLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen p-4">
        <Card className="w-full max-w-md p-8 text-center">
          <CardHeader className="pb-4">
            <div className="w-12 h-12 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-600 mx-auto mb-4">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-neutral-900">Faça login</h2>
            <p className="text-neutral-600">Acesse para gerenciar suas tarefas</p>
          </CardHeader>
          <CardContent>
            <Button
              onClick={() => navigate('/login')}
              className="w-full btn-primary"
            >
              Entrar
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-20">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary-600 flex items-center justify-center text-white font-bold text-lg shadow-soft">
              L
            </div>
            <div>
              <h1 className="text-xl font-bold text-neutral-900 tracking-tight">Lista de Tarefas</h1>
              <p className="text-sm text-neutral-500">Bem-vindo, {user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => refresh()} className="px-3">
              <Clock className="w-4 h-4" /> <span className="hidden sm:inline">Atualizar</span>
            </Button>
            <Button onClick={() => setOpenCreate(true)} className="btn-primary px-5">
              <Plus className="w-4 h-4" /> Nova tarefa
            </Button>
          </div>
        </div>
      </header>

      <main className="px-6 py-8">
        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            label="Total"
            value={stats.total}
            icon={<Clock className="w-5 h-5 text-neutral-500" />}
            color="bg-neutral-100 text-neutral-600"
          />
          <StatCard
            label="Pendentes"
            value={stats.active}
            icon={<AlertCircle className="w-5 h-5 text-amber-500" />}
            color="bg-amber-100 text-amber-600"
          />
          <StatCard
            label="Concluídas"
            value={stats.completed}
            icon={<CheckCircle2 className="w-5 h-5 text-green-500" />}
            color="bg-green-100 text-green-600"
          />
        </div>

        {/* Controles de filtro e busca */}
        <div className="flex flex-col md:flex-row gap-4 mb-6 items-end">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <Input
                placeholder="Buscar tarefas..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex gap-2">
            {['all', 'active', 'completed'].map((f) => (
              <Button
                key={f}
                variant="secondary"
                onClick={() => setFilter(f as TaskFilter)}
                className={`px-4 ${
                  filter === f
                    ? 'bg-primary-600 text-white border-primary-600 hover:bg-primary-700'
                    : ''
                }`}
              >
                {f === 'all' ? 'Todas' : f === 'active' ? 'Pendentes' : 'Concluídas'}
              </Button>
            ))}
          </div>
        </div>

        {/* Conteúdo */}
        {loading && (
          <div className="flex items-center justify-center py-16">
            <Spinner size="lg" />
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-3 mb-6">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        {!loading && visibleTasks.length > 0 ? (
          <div className="space-y-4">
            {visibleTasks.map((task) => (
              <Card key={task.id} className="hover:shadow-elevated transition-shadow group">
                <CardHeader className="flex flex-row items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleToggle(task)}
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        task.completed
                          ? 'border-green-500 bg-green-500'
                          : 'border-neutral-300 hover:border-primary-500'
                      }`}
                    >
                      {task.completed && (
                        <CheckCircle2 className="w-3 h-3 text-white" />
                      )}
                    </button>
                    <div>
                      <h3 className={`font-medium text-neutral-900 ${
                        task.completed ? 'line-through text-neutral-400' : ''
                      }`}>{task.title}</h3>
                      {task.description && (
                        <p className={`text-sm text-neutral-500 ${
                          task.completed ? 'line-through text-neutral-400' : ''
                        } truncate max-w-[300px]`}>{task.description}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={task.completed ? 'success' : 'warning'} className="text-[10px]">
                      {task.completed ? 'Concluída' : 'Pendente'}
                    </Badge>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => navigate(`/tasks/${task.id}`)}
                        className="p-2 text-neutral-400 hover:text-primary-600 hover:bg-neutral-100 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(task.id)}
                        className="p-2 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Excluir"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : (
          !loading && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-medium text-neutral-900">Nenhuma tarefa encontrada</h3>
              <p className="text-neutral-500 mt-1">
                {search ? 'Tente ajustar sua busca' : 'Comece criando sua primeira tarefa'}
              </p>
              {!search && (
                <Button onClick={() => setOpenCreate(true)} className="mt-6 btn-primary">
                  <Plus className="w-4 h-4" /> Criar tarefa
                </Button>
              )}
            </div>
          )
        )}
      </main>

      {/* Modal criar tarefa */}
      <dialog
        className="fixed inset-0 z-50"
        open={openCreate}
        onClose={(e) => {
          e.preventDefault();
          setOpenCreate(false);
        }}
      >
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={(e) => {
          e.preventDefault();
          setOpenCreate(false);
        }} />
        <div className="fixed left-[50%] top-[50%] -translate-x-[50%] -translate-y-[50%] w-full max-w-md p-6 bg-white rounded-2xl shadow-elevated border border-neutral-200">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-xl bg-primary-100 flex items-center justify-center text-primary-600">
              <Plus className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-bold text-neutral-900">Nova tarefa</h2>
          </div>
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <Label htmlFor="modal-title">Título</Label>
              <Input
                id="modal-title"
                type="text"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                placeholder="Nome da tarefa"
                required
                autoFocus
              />
            </div>
            <div>
              <Label htmlFor="modal-desc">Descrição</Label>
              <Input
                id="modal-desc"
                type="text"
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                placeholder="Detalhes da tarefa"
              />
            </div>
            <div className="flex gap-3 pt-4">
              <Button variant="ghost" onClick={() => setOpenCreate(false)} className="flex-1">
                Cancelar
              </Button>
              <Button type="submit" className="flex-1 btn-primary">
                Salvar tarefa
              </Button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

function StatCard({ label, value, icon, color }: StatCardProps) {
  return (
    <Card className="p-5 hover:shadow-soft transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-neutral-500">{label}</p>
          <p className="text-2xl font-bold text-neutral-900 mt-1">{value}</p>
        </div>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          {icon}
        </div>
      </div>
    </Card>
  );
}
