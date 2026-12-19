import { FC } from 'react';

type SpinnerProps = {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
};

export const Spinner: FC<SpinnerProps> = ({ className, size = 'md' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <div
      className={`animate-spin rounded-full border-2 border-neutral-200 border-t-primary-600 ${sizes[size]} ${className || ''}`}
      role="status"
    >
      <span className="sr-only">Carregando...</span>
    </div>
  );
};
