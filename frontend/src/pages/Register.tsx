import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button, Input, Label } from '@/components/ui';
import { UserPlus, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';

export default function Register() {
  const { register, loading, error } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await register(email, password);
      navigate('/login');
    } catch {
      // o erro é mostrado no hook
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-neutral-50 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-primary-600 flex items-center justify-center text-white mx-auto mb-4 shadow-soft">
            <UserPlus className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">Criar conta</h1>
          <p className="text-neutral-600 mt-2">Cadastre-se para começar a organizar suas tarefas</p>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-600" />
            {error}
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-card border border-neutral-200/60 p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Email</Label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  required
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Label className="block mb-1">Senha</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="pl-10"
                />
              </div>
            </div>
            <Button type="submit" disabled={loading} className="w-full btn-primary">
              {loading ? (
                <>
                  <span className="flex items-center gap-2 animate-pulse">Cadastrando...</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <ArrowRight className="w-4 h-4 mr-2" /> Criar conta
                </>
              )}
            </Button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-neutral-600">
            Já tem conta?{' '}
            <a href="/login" className="text-primary-600 hover:text-primary-700 font-medium">
              Entrar
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
