import { FC } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

type ButtonProps = {
  variant?: ButtonVariant;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  children: React.ReactNode;
};

export const Button: FC<ButtonProps> = ({
  variant = 'primary',
  className,
  disabled,
  type = 'button',
  onClick,
  children,
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary:
      'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 shadow-soft',
    secondary:
      'bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-50 focus:ring-neutral-500 shadow-card',
    ghost:
      'text-neutral-600 hover:bg-neutral-100 focus:ring-neutral-500',
    danger:
      'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500 shadow-soft',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variantStyles[variant]} ${disabled && 'opacity-50 cursor-not-allowed'} ${className || ''}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
