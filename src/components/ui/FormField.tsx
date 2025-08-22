import { FormError } from './FormError';

interface FormFieldProps {
  label: string;
  name: string;
  error?: string;
  children: React.ReactNode;
  required?: boolean;
}

export function FormField({ label, name, error, children, required }: FormFieldProps) {
  return (
    <div>
      <label 
        htmlFor={name} 
        className="block text-sm font-medium text-gold-400"
        aria-required={required}
      >
        {label}
      </label>
      <div className="mt-1">
        {children}
      </div>
      <FormError error={error} />
    </div>
  );
}