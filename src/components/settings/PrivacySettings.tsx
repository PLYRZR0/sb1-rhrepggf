import { useState, useEffect } from 'react';
import { Lock } from 'lucide-react';
import { Button } from '../ui/Button';
import { Alert } from '../ui/Alert';
import { useAuth } from '../../lib/auth/hooks';
import { getPrivacySettings, updatePrivacySettings } from '../../lib/security/privacy';
import type { PrivacySettings as Settings } from '../../types/security';

export function PrivacySettings() {
  const { user } = useAuth();
  const [settings, setSettings] = useState<Settings>({
    showEmail: false,
    showPhone: false,
    allowMessages: true,
    marketingConsent: false,
    dataProcessingConsent: false
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) return;

    async function loadSettings() {
      try {
        const data = await getPrivacySettings(user.id);
        if (data) {
          setSettings(data);
        }
      } catch (err) {
        setError('Failed to load privacy settings');
      }
    }

    loadSettings();
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);
      
      await updatePrivacySettings(user.id, settings);
      setSuccess(true);
    } catch (err) {
      setError('Failed to update privacy settings');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gold-400/10 rounded-full flex items-center justify-center">
          <Lock className="w-5 h-5 text-gold-400" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Privacy</h2>
          <p className="text-sm text-gray-400">
            Beheer je privacy-instellingen en toestemmingen
          </p>
        </div>
      </div>

      {error && (
        <Alert type="error" className="mb-4">
          {error}
        </Alert>
      )}

      {success && (
        <Alert type="success" className="mb-4">
          Je privacy-instellingen zijn bijgewerkt
        </Alert>
      )}

      <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-6 space-y-6">
        <div>
          <h3 className="text-white font-medium mb-4">Zichtbaarheid</h3>
          <div className="space-y-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={settings.showEmail}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  showEmail: e.target.checked
                }))}
                className="rounded border-gold-500/20 text-gold-400 focus:ring-gold-500"
              />
              <span className="text-gray-300">Toon mijn e-mailadres aan andere gebruikers</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={settings.showPhone}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  showPhone: e.target.checked
                }))}
                className="rounded border-gold-500/20 text-gold-400 focus:ring-gold-500"
              />
              <span className="text-gray-300">Toon mijn telefoonnummer aan andere gebruikers</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={settings.allowMessages}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  allowMessages: e.target.checked
                }))}
                className="rounded border-gold-500/20 text-gold-400 focus:ring-gold-500"
              />
              <span className="text-gray-300">Sta berichten van andere gebruikers toe</span>
            </label>
          </div>
        </div>

        <div>
          <h3 className="text-white font-medium mb-4">Toestemmingen</h3>
          <div className="space-y-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={settings.marketingConsent}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  marketingConsent: e.target.checked
                }))}
                className="rounded border-gold-500/20 text-gold-400 focus:ring-gold-500"
              />
              <span className="text-gray-300">
                Ik ga akkoord met het ontvangen van marketing e-mails
              </span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={settings.dataProcessingConsent}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  dataProcessingConsent: e.target.checked
                }))}
                className="rounded border-gold-500/20 text-gold-400 focus:ring-gold-500"
              />
              <span className="text-gray-300">
                Ik ga akkoord met de verwerking van mijn gegevens volgens de privacyverklaring
              </span>
            </label>
          </div>
        </div>

        <div className="flex justify-end">
          <Button
            onClick={handleSave}
            disabled={loading}
          >
            {loading ? 'Opslaan...' : 'Instellingen opslaan'}
          </Button>
        </div>
      </div>
    </div>
  );
}