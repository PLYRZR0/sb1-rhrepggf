interface BadgeProps {
  variant: 'success' | 'warning' | 'error' | 'info';
  children: React.ReactNode;
}

const variants = {
  success: 'bg-green-900/20 text-green-400 border border-green-500/20 backdrop-blur-sm',
  warning: 'bg-yellow-900/20 text-yellow-400 border border-yellow-500/20 backdrop-blur-sm',
  error: 'bg-red-900/20 text-red-400 border border-red-500/20 backdrop-blur-sm',
  info: 'bg-gold-400/10 text-gold-400 border border-gold-500/20'
};

export function Badge({ variant, children }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
}