interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function LoadingSpinner({ size = 'md', className = '' }: LoadingSpinnerProps) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-12 h-12'
  };

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className={`${sizes[size]} border-2 border-gold-400/20 border-t-gold-400 rounded-full animate-spin absolute`} />
      <div className={`${sizes[size]} border-2 border-gold-400/10 border-b-gold-400/30 rounded-full animate-spin-slow`} />
      <div className={`${sizes[size]} border-2 border-gold-400/5 rounded-full absolute`} />
    </div>
  );
}