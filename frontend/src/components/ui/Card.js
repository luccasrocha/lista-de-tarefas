import { jsx as _jsx } from "react/jsx-runtime";
export const Card = ({ className, children, }) => {
    return (_jsx("div", { className: `card ${className || ''}`, children: children }));
};
export const CardHeader = ({ className, children, }) => {
    return (_jsx("div", { className: "flex flex-col space-y-1.5 p-5 {className || ''}", children: children }));
};
export const CardContent = ({ className, children, }) => {
    return _jsx("div", { className: "p-5 {className || ''}", children: children });
};
export const CardFooter = ({ className, children, }) => {
    return (_jsx("div", { className: "p-5 border-t border-neutral-100 {className || ''}", children: children }));
};
