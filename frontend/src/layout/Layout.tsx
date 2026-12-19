import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import type { ReactNode } from 'react';
import {
  LayoutDashboard,
  LogOut,
  User,
  CheckCircle2,
  AlertCircle,
  Settings,
  Menu,
  ChevronRight,
} from 'lucide-react';

export default function Layout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Mobile top bar */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-neutral-200">
        <button
          onClick={() => setSidebarOpen((o) => !o)}
          className="text-neutral-600 hover:text-neutral-900"
          aria-label="Abrir menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 pl-2">
          <div className="w-8 h-8 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold text-sm">
            L
          </div>
          <span className="font-bold text-xl tracking-tight text-neutral-900">Lista de Tarefas</span>
        </div>
      </div>

      {/* Sidebar (desktop) */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-neutral-200 transition-transform duration-300 transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:relative lg:translate-x-0`}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold text-sm shadow-soft">
              L
            </div>
            <span className="font-bold text-xl tracking-tight text-neutral-900">Lista de Tarefas</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 text-neutral-400 hover:text-neutral-900"
            aria-label="Fechar menu"
          >
            <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="mt-6 space-y-1 px-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-700 font-medium bg-primary-50 text-primary-600"
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </a>
        </nav>

        <div className="mt-auto p-6 border-t border-neutral-100">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-500">
              <User className="w-4 h-4" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-neutral-900 truncate">
                {user?.email || 'Usuário'}
              </p>
              <p className="text-xs text-neutral-500 truncate">lista-de-tarefas</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="mt-4 w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-neutral-600 font-medium hover:bg-neutral-50 hover:text-neutral-900 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-black/40 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content */}
      <div className={`lg:pl-64 ${!sidebarOpen ? 'lg:pl-0' : ''}`}>
        {children}
      </div>
    </div>
  );
}
