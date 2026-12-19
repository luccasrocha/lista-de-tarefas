import { FC } from 'react';

type BadgeVariant = 'default' | 'success' | 'warning' | 'neutral';

type BadgeProps = {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
};

export const Badge: FC<BadgeProps> = ({
  variant = 'default',
  className,
  children,
}) => {
  const variantStyles = {
    default:
      'border-neutral-300 text-neutral-600 bg-neutral-50',
    success:
      'border-green-200 text-green-700 bg-green-50',
    warning:
      'border-amber-200 text-amber-700 bg-amber-50',
    neutral:
      'border-neutral-300 text-neutral-600 bg-neutral-50',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium border ${variantStyles[variant]} ${className || ''}`}
    >
      {children}
    </span>
  );
};
