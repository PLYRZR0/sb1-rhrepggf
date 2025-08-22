import { useState, useEffect } from 'react';
import { Shield, AlertTriangle } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/auth/hooks';
import { Alert } from '../ui/Alert';
import { LoadingSpinner } from '../ui/LoadingSpinner';

interface SecurityAudit {
  lastPasswordChange: Date | null;
  unusualLogins: boolean;
  recentDevices: number;
  securityScore: number;
}

export function SecurityAudit() {
  const { user } = useAuth();
  const [audit, setAudit] = useState<SecurityAudit | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    async function performAudit() {
      try {
        setLoading(true);
        setError(null);

        // Get last password change
        const { data: authData } = await supabase
          .from('auth_events')
          .select('created_at')
          .eq('user_id', user.id)
          .eq('type', 'password_change')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        // Get recent devices
        const { count: deviceCount } = await supabase
          .from('auth_sessions')
          .select('*', { count: 'exact' })
          .eq('user_id', user.id)
          .gt('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

        // Check for unusual logins
        const { data: loginData } = await supabase
          .from('auth_events')
          .select('ip_address')
          .eq('user_id', user.id)
          .eq('type', 'login')
          .order('created_at', { ascending: false })
          .limit(10);

        const uniqueIPs = new Set(loginData?.map(login => login.ip_address));
        const unusualLogins = uniqueIPs.size > 3;

        // Calculate security score
        let score = 100;
        if (!authData?.created_at) score -= 20;
        if (unusualLogins) score -= 15;
        if ((deviceCount || 0) > 3) score -= 10;
        if (!user.email_confirmed_at) score -= 25;

        setAudit({
          lastPasswordChange: authData?.created_at ? new Date(authData.created_at) : null,
          unusualLogins,
          recentDevices: deviceCount || 0,
          securityScore: score
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to perform security audit');
      } finally {
        setLoading(false);
      }
    }

    performAudit();
  }, [user]);

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert type="error">
        {error}
      </Alert>
    );
  }

  if (!audit) return null;

  return (
    <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-gold-400/10 rounded-full flex items-center justify-center">
          <Shield className="w-6 h-6 text-gold-400" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">
            Security Audit
          </h3>
          <p className="text-sm text-gray-400">
            Overzicht van je accountbeveiliging
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Security Score */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Security Score</span>
            <span className={`text-lg font-semibold ${
              audit.securityScore >= 80 ? 'text-green-400' :
              audit.securityScore >= 60 ? 'text-yellow-400' :
              'text-red-400'
            }`}>
              {audit.securityScore}%
            </span>
          </div>
          <div className="w-full bg-dark-800/50 rounded-full h-2">
            <div
              className={`h-full rounded-full transition-all ${
                audit.securityScore >= 80 ? 'bg-green-400' :
                audit.securityScore >= 60 ? 'bg-yellow-400' :
                'bg-red-400'
              }`}
              style={{ width: `${audit.securityScore}%` }}
            />
          </div>
        </div>

        {/* Warnings */}
        {audit.securityScore < 100 && (
          <div className="space-y-2">
            {!audit.lastPasswordChange && (
              <Alert type="warning">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Je hebt je wachtwoord nog nooit gewijzigd
                </div>
              </Alert>
            )}
            
            {audit.unusualLogins && (
              <Alert type="warning">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Ongebruikelijke inlogactiviteit gedetecteerd
                </div>
              </Alert>
            )}
            
            {audit.recentDevices > 3 && (
              <Alert type="warning">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Veel verschillende apparaten actief
                </div>
              </Alert>
            )}
            
            {!user.email_confirmed_at && (
              <Alert type="warning">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  E-mailadres nog niet geverifieerd
                </div>
              </Alert>
            )}
          </div>
        )}

        {/* Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-400">Laatste wachtwoord wijziging</p>
            <p className="text-white">
              {audit.lastPasswordChange
                ? new Date(audit.lastPasswordChange).toLocaleDateString()
                : 'Nooit'}
            </p>
          </div>
          
          <div>
            <p className="text-gray-400">Actieve apparaten (30 dagen)</p>
            <p className="text-white">{audit.recentDevices}</p>
          </div>
        </div>
      </div>
    </div>
  );
}