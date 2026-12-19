import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, ...props }) => {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm font-medium">{label}</label>}
      <input className="border rounded p-2" {...props} />
    </div>
  );
};

export const Label: React.FC<React.LabelHTMLAttributes<HTMLLabelElement>> = ({ children, ...props }) => {
  return <label className="text-sm font-medium" {...props}>{children}</label>;
};

export const InputGroup: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="flex gap-2">{children}</div>;
};
