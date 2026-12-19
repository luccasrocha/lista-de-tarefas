import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import { useAuth } from '../hooks/useAuth';
import { Button, Card, CardHeader, CardContent, Badge } from '@/components/ui';
export default function TaskList() {
    const { user } = useAuth();
    const { tasks, loading, error, createTask, updateTask, refresh } = useTasks(user?.id);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    useEffect(() => {
        refresh();
    }, [refresh]);
    const handleCreate = async (e) => {
        e.preventDefault();
        if (!title.trim())
            return;
        try {
            await createTask({ title, description });
            setTitle('');
            setDescription('');
            refresh();
        }
        catch {
            // erro tratado no hook
        }
    };
    const handleToggle = async (task) => {
        try {
            await updateTask(task.id, { completed: !task.completed });
            refresh();
        }
        catch {
            // erro tratado
        }
    };
    return (_jsxs("div", { className: "min-h-screen", children: [_jsx("nav", { className: "bg-primary-600 text-white py-4", children: _jsxs("div", { className: "container mx-auto px-4 flex items-center justify-between", children: [_jsx("div", { className: "flex items-center flex-shrink-0 text-xl font-bold", children: "Lista de Tarefas" }), _jsx("div", { className: "flex items-center", children: _jsx(Button, { onClick: () => {
                                    localStorage.removeItem('access_token');
                                    window.location.href = '/login';
                                }, className: "bg-neutral-600 text-neutral-900 hover:bg-neutral-500", children: "Sair" }) })] }) }), _jsx("main", { className: "container mx-auto px-4 py-8 max-w-4xl", children: _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: [_jsxs("div", { className: "bg-card p-6 rounded-2xl shadow-elevated", children: [_jsx("h2", { className: "text-2xl font-bold text-neutral-900 mb-6", children: "Nova Tarefa" }), _jsxs("form", { onSubmit: handleCreate, className: "space-y-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-neutral-700 mb-1", children: "T\u00EDtulo" }), _jsx("input", { type: "text", value: title, onChange: (e) => setTitle(e.target.value), className: "input w-full", placeholder: "Nome da tarefa" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-neutral-700 mb-1", children: "Descri\u00E7\u00E3o" }), _jsx("input", { type: "text", value: description, onChange: (e) => setDescription(e.target.value), className: "input w-full", placeholder: "Detalhes da tarefa" })] }), _jsx(Button, { type: "submit", className: "btn-primary w-full", children: "Adicionar Tarefa" })] })] }), _jsxs("div", { children: [loading && (_jsx("div", { className: "flex items-center justify-center py-8", children: _jsx("div", { className: "w-6 h-0.5 bg-primary-500 rounded-full" }) })), error && (_jsxs("div", { className: "p-6 text-center", children: [_jsx("div", { className: "text-red-600", children: _jsx("span", { className: "text-sm font-medium", children: error }) }), _jsx("div", { className: "mt-4", children: _jsx(Button, { onClick: () => refresh(), children: "Tentar novamente" }) })] })), !loading && !error && tasks.length > 0 && (_jsx("div", { className: "space-y-4", children: tasks.map((task) => (_jsxs(Card, { children: [_jsx(CardHeader, { children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("h3", { className: "text-lg font-medium", children: task.title }), _jsx(Badge, { className: task.completed ? 'bg-green-600' : 'bg-yellow-500', children: task.completed ? 'Concluída' : 'Pendente' })] }) }), _jsx(CardContent, { children: task.description ? (_jsx("p", { className: "text-sm text-neutral-700", children: task.description })) : (_jsx("p", { className: "text-sm text-neutral-500 italic", children: "Sem descri\u00E7\u00E3o" })) }), _jsx("div", { className: "px-5 pb-5", children: _jsx(Button, { onClick: () => handleToggle(task), variant: task.completed ? 'secondary' : 'primary', className: "w-full", children: task.completed ? 'Reabrir' : 'Marcar como concluída' }) })] }, task.id))) })), !loading && !error && tasks.length === 0 && (_jsx("div", { className: "p-6 text-center", children: _jsx("p", { className: "text-neutral-600", children: "Nenhuma tarefa encontrada" }) }))] })] }) })] }));
}
