import { useState, useEffect } from 'react';
import { History, LogOut } from 'lucide-react';
import { Button } from '../ui/Button';
import { Alert } from '../ui/Alert';
import { useAuth } from '../../lib/auth/hooks';
import { db } from '../../lib/database/storage';

export function SessionsTab() {
  const { user } = useAuth();
  const [lastSession, setLastSession] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    async function fetchLastSession() {
      try {
        const sessions = db.find('auth_sessions', { userId: user.id });
        const lastSession = sessions[sessions.length - 1];
        setLastSession(lastSession);
      } catch (err) {
        setError('Failed to load session information');
      }
    }

    fetchLastSession();
  }, [user]);

  const handleInvalidateSessions = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const sessions = db.find('auth_sessions', { userId: user.id });
      
      sessions.forEach(session => {
        db.update('auth_sessions', session.id, { invalidated: true });
      });
      
      // User will be automatically logged out
    } catch (err) {
      setError('Failed to invalidate sessions');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gold-400/10 rounded-full flex items-center justify-center">
          <History className="w-5 h-5 text-gold-400" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Actieve Sessies</h2>
          <p className="text-sm text-gray-400">
            Beheer je actieve sessies en apparaten
          </p>
        </div>
      </div>

      {error && (
        <Alert type="error" className="mb-4">
          {error}
        </Alert>
      )}

      <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium text-white mb-1">Huidige Sessie</h3>
            <p className="text-sm text-gray-400">
              {lastSession?.userAgent || navigator.userAgent}
            </p>
            <p className="text-sm text-gray-400">
              IP: {lastSession?.ip || 'Unknown'}
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={handleInvalidateSessions}
            disabled={loading}
            className="!from-red-600 !to-red-500"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Alle sessies beëindigen
          </Button>
        </div>
      </div>
    </div>
  );
}