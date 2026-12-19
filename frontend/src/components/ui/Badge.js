import { jsx as _jsx } from "react/jsx-runtime";
export const Badge = ({ className, children, }) => {
    return (_jsx("span", { className: `inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium border ${className || ''}`, children: children }));
};
