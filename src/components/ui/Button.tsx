import { type ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  'aria-label'?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
}

export function Button({ 
  children, 
  variant = 'primary',
  className = '',
  'aria-label': ariaLabel,
  type = 'button',
  disabled = false,
  onClick 
}: ButtonProps) {
  const baseStyles = 'rounded-md px-4 py-2 text-sm font-semibold transition-colors';
  const variants = {
    primary: 'bg-gradient-to-r from-primary-900 to-primary-800 text-white hover:from-accent-900 hover:to-primary-900 shadow-lg shadow-primary-900/20',
    secondary: 'bg-secondary-800/50 text-neutral-50 border border-primary-500/20 hover:border-primary-500/40 backdrop-blur-sm'
  };

  return (
    <button 
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${baseStyles} ${variants[variant]} ${className} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}