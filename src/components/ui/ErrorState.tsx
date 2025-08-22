import { AlertCircle } from 'lucide-react';
import { Button } from './Button';

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({ 
  title = 'Er is iets misgegaan', 
  message, 
  onRetry,
  className = '' 
}: ErrorStateProps) {
  return (
    <div className={`text-center py-12 bg-dark-900/50 backdrop-blur-sm border border-red-500/20 rounded-lg ${className}`}>
      <div className="w-16 h-16 bg-red-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
        <AlertCircle className="w-8 h-8 text-red-400" />
      </div>
      <h3 className="text-lg font-medium text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-400 mb-8 max-w-md mx-auto">
        {message}
      </p>
      {onRetry && (
        <Button 
          onClick={onRetry}
          variant="primary"
          className="!from-red-600 !to-red-500 hover:!from-red-500 hover:!to-red-400"
        >
          Opnieuw proberen
        </Button>
      )}
    </div>
  );
}