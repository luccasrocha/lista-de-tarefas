import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import TaskList from './pages/TaskList';
import { useAuth } from './hooks/useAuth';
export default function App() {
    const { user } = useAuth();
    return (_jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Dashboard, {}) }), _jsx(Route, { path: "/login", element: _jsx(Login, {}) }), _jsx(Route, { path: "/register", element: _jsx(Register, {}) }), _jsx(Route, { path: "/tasks", element: user ? _jsx(TaskList, {}) : _jsxs("nav", { className: "flex flex-col items-center justify-center min-h-screen p-4", children: [_jsx("p", { className: "mb-4 text-neutral-600", children: "Fa\u00E7a login para acessar suas tarefas" }), _jsx("a", { href: "/login", className: "text-primary-600 hover:underline", children: "Entrar" })] }) })] }));
}
