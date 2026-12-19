import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import TaskList from './pages/TaskList';
import { useAuth } from './hooks/useAuth';

export default function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/tasks"
        element={
          user ? <TaskList /> : <nav className="flex flex-col items-center justify-center min-h-screen p-4"><p className="mb-4 text-neutral-600">Faça login para acessar suas tarefas</p><a href="/login" className="text-primary-600 hover:underline">Entrar</a></nav>
        }
      />
    </Routes>
  );
}