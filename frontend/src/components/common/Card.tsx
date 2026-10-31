import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'glass' | 'interactive';
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  className = '',
  ...props
}) => {
  const baseStyles = 'rounded-xl border transition-all duration-200';

  const variantStyles = {
    default:
      'bg-white dark:bg-navy-850 border-slate-200/80 dark:border-navy-700/80 text-slate-900 dark:text-slate-100 shadow-sm',
    elevated:
      'bg-slate-50 dark:bg-navy-800 border-slate-200 dark:border-navy-700 text-slate-900 dark:text-slate-100 shadow-md',
    glass:
      'bg-white/80 dark:bg-navy-850/80 backdrop-blur-md border-slate-200/60 dark:border-navy-700/60 shadow-lg',
    interactive:
      'bg-white dark:bg-navy-850 border-slate-200/80 dark:border-navy-700/80 hover:border-brand-500/50 dark:hover:border-brand-500/40 hover:shadow-glow cursor-pointer text-slate-900 dark:text-slate-100',
  };

  return (
    <div className={`${baseStyles} ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
};
