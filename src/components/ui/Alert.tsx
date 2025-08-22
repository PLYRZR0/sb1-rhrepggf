import { AlertCircle, CheckCircle, XCircle, Info } from 'lucide-react';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const variants = {
  success: {
    wrapper: 'bg-green-900/20 border-green-500/20 backdrop-blur-sm',
    icon: 'text-green-400',
    title: 'text-green-400',
    content: 'text-green-300'
  },
  error: {
    wrapper: 'bg-red-900/20 border-red-500/20 backdrop-blur-sm',
    icon: 'text-red-400',
    title: 'text-red-400',
    content: 'text-red-300'
  },
  warning: {
    wrapper: 'bg-yellow-900/20 border-yellow-500/20 backdrop-blur-sm',
    icon: 'text-yellow-400',
    title: 'text-yellow-400',
    content: 'text-yellow-300'
  },
  info: {
    wrapper: 'bg-gold-900/20 border-gold-500/20 backdrop-blur-sm',
    icon: 'text-gold-400',
    title: 'text-gold-400',
    content: 'text-gold-300'
  }
};

const icons = {
  success: CheckCircle,
  error: XCircle,
  warning: AlertCircle,
  info: Info
};

export function Alert({ type, title, children, className = '' }: AlertProps) {
  const Icon = icons[type];
  const styles = variants[type];

  return (
    <div className={`flex gap-3 p-4 rounded-lg border ${styles.wrapper} ${className}`}>
      <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${styles.icon}`} />
      <div>
        {title && (
          <h3 className={`text-sm font-medium mb-1 ${styles.title}`}>
            {title}
          </h3>
        )}
        <div className={`text-sm ${styles.content}`}>{children}</div>
      </div>
    </div>
  );
}