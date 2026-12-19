import { FC } from 'react';

type BadgeProps = {
  className?: string;
  children: React.ReactNode;
};

export const Badge: FC<BadgeProps> = ({
  className,
  children,
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium border ${className || ''}`}
    >
      {children}
    </span>
  );
};