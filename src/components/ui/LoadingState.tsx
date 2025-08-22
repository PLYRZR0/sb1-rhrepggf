import { LoadingSpinner } from './LoadingSpinner';

interface LoadingStateProps {
  message?: string;
  className?: string;
}

export function LoadingState({ message = 'Laden...', className = '' }: LoadingStateProps) {
  return (
    <div className={`text-center py-12 bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg ${className}`}>
      <LoadingSpinner size="lg" className="mx-auto" />
      <p className="mt-4 text-gold-400/80 animate-pulse">{message}</p>
    </div>
  );
}