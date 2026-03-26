import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface IconButtonProps {
  children: ReactNode;
  onClick?: () => void;
  active?: boolean;
  title?: string;
  className?: string;
  disabled?: boolean;
}

export function IconButton({ children, onClick, active, title, className, disabled }: IconButtonProps) {
  return (
    <button
      onClick={onClick}
      title={title}
      disabled={disabled}
      className={cn(
        'p-1.5 rounded-md transition-colors',
        active
          ? 'bg-accent-light/50 text-text-primary'
          : 'text-text-muted hover:text-text-secondary hover:bg-surface-alt',
        disabled && 'opacity-40 cursor-not-allowed',
        className
      )}
    >
      {children}
    </button>
  );
}
