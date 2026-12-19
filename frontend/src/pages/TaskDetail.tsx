import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTasks } from '@/hooks/useTasks';
import { useAuth } from '@/hooks/useAuth';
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
  Save,
  Trash2,
  ArrowLeft,
  CheckCircle2,
  Clock,
  MoreHorizontal,
} from 'lucide-react';
import type { Task } from '@/types/task';

export default function TaskDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { tasks, loading, error, updateTask, deleteTask, refresh } =
    useTasks(user?.id);

  const task = tasks.find((t) => t.id === id);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setCompleted(task.completed);
    }
  }, [task]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleSave = async () => {
    if (!id) return;
    setSaving(true);
    try {
      await updateTask(id, { title, description, completed });
      toast.success('Tarefa atualizada');
      navigate('/');
    } catch {
      // erro tratado
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!id || !window.confirm('Tem certeza que deseja excluir esta tarefa?')) return;
    try {
      await deleteTask(id);
      toast.success('Tarefa excluída');
      navigate('/');
    } catch {
      // erro tratado
    }
  };

  if (loading || !task) {
    return (
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="max-w-md">
          <Card className="text-center p-8">
            <CardContent>
              <Spinner size="lg" className="mx-auto mb-4" />
              <p className="text-neutral-600">Carregando tarefa...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-2xl mx-auto px-6 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Button variant="ghost" onClick={() => navigate('/')} className="text-sm">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Voltar
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleSave()}
                  disabled={saving}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    completed
                      ? 'border-green-500 bg-green-500'
                      : 'border-neutral-300 hover:border-primary-500'
                  }`}
                >
                  {completed && <CheckCircle2 className="w-3 h-3 text-white" />}
                </button>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="text-xl font-bold border-0 focus:ring-0 p-0 bg-transparent text-neutral-900"
                  placeholder="Título da tarefa"
                  disabled={saving}
                />
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={completed ? 'success' : 'warning'} className="text-[10px]">
                  {completed ? 'Concluída' : 'Pendente'}
                </Badge>
                <Button variant="ghost" onClick={handleDelete} disabled={saving} className="text-sm">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-neutral-500">
              <Clock className="w-3 h-3" />
              <span>Criada em {new Date(task.createdAt).toLocaleDateString('pt-BR')}</span>
            </div>
          </CardHeader>

          <CardContent className="pb-0">
            <div>
              <Label className="mb-2 block">Descrição</Label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full min-h-[200px] rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-y transition-shadow duration-150 disabled:opacity-50"
                placeholder="Adicione detalhes sobre esta tarefa..."
                disabled={saving}
              />
            </div>
          </CardContent>

          <CardFooter className="flex justify-between items-center">
            <Button
              onClick={handleSave}
              disabled={saving}
              className="btn-primary"
            >
              {saving ? 'Salvando...' : <><Save className="w-4 h-4 mr-2" />Salvar alterações</>}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

