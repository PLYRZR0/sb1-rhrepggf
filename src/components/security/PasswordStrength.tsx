import { useState } from 'react';
import { Check, X } from 'lucide-react';

interface PasswordStrengthProps {
  password: string;
}

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const [focused, setFocused] = useState(false);

  const requirements = [
    {
      text: 'Minimaal 8 karakters',
      test: (p: string) => p.length >= 8
    },
    {
      text: 'Minimaal één hoofdletter',
      test: (p: string) => /[A-Z]/.test(p)
    },
    {
      text: 'Minimaal één kleine letter',
      test: (p: string) => /[a-z]/.test(p)
    },
    {
      text: 'Minimaal één cijfer',
      test: (p: string) => /[0-9]/.test(p)
    },
    {
      text: 'Minimaal één speciaal karakter',
      test: (p: string) => /[^A-Za-z0-9]/.test(p)
    }
  ];

  const strength = requirements.filter(req => req.test(password)).length;
  const percentage = (strength / requirements.length) * 100;

  return (
    <div className="mt-1">
      <div className="w-full h-1 bg-dark-800/50 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${
            percentage <= 20 ? 'bg-red-500' :
            percentage <= 40 ? 'bg-orange-500' :
            percentage <= 60 ? 'bg-yellow-500' :
            percentage <= 80 ? 'bg-green-500' :
            'bg-emerald-500'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {(focused || password) && (
        <div className="mt-2 space-y-1">
          {requirements.map((req, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-sm"
            >
              {req.test(password) ? (
                <Check className="w-4 h-4 text-green-400" />
              ) : (
                <X className="w-4 h-4 text-red-400" />
              )}
              <span className={req.test(password) ? 'text-green-400' : 'text-gray-400'}>
                {req.text}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}