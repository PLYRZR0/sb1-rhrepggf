interface FormErrorProps {
  error?: string;
}

export function FormError({ error }: FormErrorProps) {
  if (!error) return null;

  return (
    <p className="mt-1 text-sm text-red-400/90 flex items-center gap-1.5">
      <span className="w-1.5 h-1.5 rounded-full bg-red-400/90 animate-pulse" />
      {error}
    </p>
  );
}