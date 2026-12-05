import React from 'react';
import Link, { LinkProps } from 'next/link';
import type { ButtonVariant, ButtonSize } from './Button';

interface LinkButtonProps extends LinkProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: Exclude<ButtonSize, 'icon'>;
  className?: string;
  target?: string;
  rel?: string;
}

export function LinkButton({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: LinkButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-1.5 font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/40';

  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-accent-500 text-bg-100 hover:bg-text-900',
    secondary: 'bg-bg-300 text-text-900 hover:bg-bg-400',
    ghost: 'bg-transparent text-text-500 hover:text-text-900 hover:bg-bg-300',
    outline: 'bg-transparent text-text-700 border border-bg-400 hover:text-text-900 hover:bg-bg-200 hover:border-bg-500',
    danger: 'bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300',
  };

  const sizes = {
    sm: 'h-8 px-3 text-xs',
    md: 'h-9 px-4 text-sm',
  };

  return (
    <Link
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
