import { FC } from 'react';

export const Card: FC<{ className?: string; children: React.ReactNode }> = ({
  className,
  children,
}) => {
  return (
    <div className={`bg-white rounded-2xl shadow-card border border-neutral-200/60 ${className || ''}`}>
      {children}
    </div>
  );
};

export const CardHeader: FC<{ className?: string; children: React.ReactNode }> = ({
  className,
  children,
}) => {
  return (
    <div className="flex flex-col space-y-1.5 p-6 {className || ''}">
      {children}
    </div>
  );
};

export const CardContent: FC<{ className?: string; children: React.ReactNode }> = ({
  className,
  children,
}) => {
  return <div className="p-6 {className || ''}">{children}</div>;
};

export const CardFooter: FC<{ className?: string; children: React.ReactNode }> = ({
  className,
  children,
}) => {
  return (
    <div className="p-6 border-t border-neutral-100 {className || ''}">
      {children}
    </div>
  );
};
