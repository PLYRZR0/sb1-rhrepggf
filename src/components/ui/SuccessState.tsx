import { CheckCircle } from 'lucide-react';
import { Button } from './Button';

interface SuccessStateProps {
  title: string;
  message: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function SuccessState({ title, message, action, className = '' }: SuccessStateProps) {
  return (
    <div className={`text-center py-12 bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg ${className}`}>
      <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
      <h3 className="text-lg font-medium text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-400 mb-6">
        {message}
      </p>
      {action && (
        <Button onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}