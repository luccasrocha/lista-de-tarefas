import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const Input = ({ label, ...props }) => {
    return (_jsxs("div", { className: "flex flex-col gap-1", children: [label && _jsx("label", { className: "text-sm font-medium", children: label }), _jsx("input", { className: "border rounded p-2", ...props })] }));
};
export const Label = ({ children, ...props }) => {
    return _jsx("label", { className: "text-sm font-medium", ...props, children: children });
};
export const InputGroup = ({ children }) => {
    return _jsx("div", { className: "flex gap-2", children: children });
};
