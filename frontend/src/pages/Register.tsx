import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button, Input, Label } from '@/components/ui';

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
      // erro tratado no hook
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="bg-card w-full max-w-md p-8 rounded-2xl shadow-elevated">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Criar conta</h1>
        <p className="text-neutral-600 mb-6">Cadastre-se para começar a organizar suas tarefas</p>
        {error && <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              required
            />
          </div>
          <div>
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Cadastrando...' : 'Criar conta'}
          </Button>
        </form>
        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/login')}
            className="text-primary-600 hover:underline"
          >
            Já tem conta? Entrar
          </button>
        </div>
      </div>
    </div>
  );
}