import { useState, useEffect } from 'react';
import { useAuth } from '../lib/auth/hooks';
import { db } from '../lib/database/storage';
import { setupMfa, verifyMfaToken, disableMfa } from '../lib/security/mfa';
import type { MfaSettings } from '../types/security';

export function useSecurity() {
  const { user } = useAuth();
  const [mfaEnabled, setMfaEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    async function loadMfaSettings() {
      try {
        const settings = db.findOne('mfa_settings', { userId: user.id });
        setMfaEnabled(settings?.enabled || false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load MFA settings');
      } finally {
        setLoading(false);
      }
    }

    loadMfaSettings();
  }, [user]);

  const handleSetupMfa = async () => {
    if (!user) throw new Error('User not authenticated');
    const { secret, qrCode } = await setupMfa(user.id);
    return { qrCode };
  };

  const handleVerifyMfa = async (token: string) => {
    if (!user) throw new Error('User not authenticated');
    const success = await verifyMfaToken(user.id, token);
    if (success) {
      setMfaEnabled(true);
    }
    return success;
  };

  const handleDisableMfa = async (token: string) => {
    if (!user) throw new Error('User not authenticated');
    const success = await disableMfa(user.id, token);
    if (success) {
      setMfaEnabled(false);
    }
    return success;
  };

  return {
    mfaEnabled,
    loading,
    error,
    setupMfa: handleSetupMfa,
    verifyMfa: handleVerifyMfa,
    disableMfa: handleDisableMfa
  };
}