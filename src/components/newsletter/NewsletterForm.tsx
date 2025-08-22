import { useState } from 'react';
import { Mail } from 'lucide-react';
import { Button } from '../ui/Button';
import { Alert } from '../ui/Alert';
import { db } from '../../lib/database/storage';

interface NewsletterFormProps {
  variant?: 'inline' | 'card';
  className?: string;
}

export function NewsletterForm({ variant = 'card', className = '' }: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || status === 'loading') return;

    try {
      setStatus('loading');
      setError(null);

      const subscriber = await db.insert('newsletter_subscribers', {
        email,
        status: 'pending',
        createdAt: new Date().toISOString()
      });

      if (!subscriber) throw new Error('Failed to subscribe');

      setStatus('success');
      setEmail('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Er is een fout opgetreden');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <Alert 
        type="success"
        title="Bedankt voor je aanmelding!"
        className={className}
      >
        We hebben je aanmelding ontvangen. Je ontvangt binnenkort een bevestigingsmail.
      </Alert>
    );
  }

  if (variant === 'inline') {
    return (
      <form onSubmit={handleSubmit} className={`flex gap-2 ${className}`}>
        <div className="flex-1">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Vul je e-mailadres in"
            className="w-full px-4 py-2 bg-dark-800/50 border border-gold-500/20 rounded-md text-white placeholder-gray-400 focus:border-gold-500 focus:ring-gold-500"
            required
          />
          {error && (
            <p className="mt-1 text-sm text-red-400">{error}</p>
          )}
        </div>
        <Button type="submit" disabled={status === 'loading'}>
          Aanmelden
        </Button>
      </form>
    );
  }

  return (
    <div className={`bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-6 ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-gold-400/10 rounded-full flex items-center justify-center">
          <Mail className="w-5 h-5 text-gold-400" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">
            Blijf op de hoogte
          </h3>
          <p className="text-sm text-gray-400">
            Ontvang de laatste updates en aanbiedingen
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Vul je e-mailadres in"
          className="w-full px-4 py-2 bg-dark-800/50 border border-gold-500/20 rounded-md text-white placeholder-gray-400 focus:border-gold-500 focus:ring-gold-500"
          required
        />
        {error && (
          <Alert type="error">
            {error}
          </Alert>
        )}
        <Button
          type="submit"
          disabled={status === 'loading'}
          className="w-full"
        >
          {status === 'loading' ? 'Bezig met aanmelden...' : 'Aanmelden'}
        </Button>
      </form>
    </div>
  );
}