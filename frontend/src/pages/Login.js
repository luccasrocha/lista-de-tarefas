import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button, Input, Label } from '@/components/ui';
export default function Login() {
    const { login, loading, error } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate('/');
        }
        catch {
            // o erro é mostrado no hook
        }
    };
    return (_jsx("div", { className: "flex items-center justify-center min-h-screen p-4", children: _jsxs("div", { className: "bg-card w-full max-w-md p-8 rounded-2xl shadow-elevated", children: [_jsx("h1", { className: "text-3xl font-bold text-neutral-900 mb-2", children: "Bem-vindo de volta" }), _jsx("p", { className: "text-neutral-600 mb-6", children: "Fa\u00E7a login para gerenciar suas tarefas" }), error && _jsx("div", { className: "mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm", children: error }), _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsxs("div", { children: [_jsx(Label, { children: "Email" }), _jsx(Input, { type: "email", value: email, onChange: (e) => setEmail(e.target.value), placeholder: "seu@email.com", required: true })] }), _jsxs("div", { children: [_jsx(Label, { children: "Senha" }), _jsx(Input, { type: "password", value: password, onChange: (e) => setPassword(e.target.value), placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", required: true })] }), _jsx(Button, { type: "submit", disabled: loading, className: "w-full", children: loading ? 'Entrando...' : 'Entrar' })] }), _jsx("div", { className: "mt-6 text-center", children: _jsx("button", { onClick: () => navigate('/register'), className: "text-primary-600 hover:underline", children: "N\u00E3o tem conta? Cadastre-se" }) })] }) }));
}
