import { useState } from 'react';
import { Shield, Key } from 'lucide-react';
import { Button } from '../ui/Button';
import { Alert } from '../ui/Alert';
import { Modal } from '../ui/Modal';
import { FormField } from '../ui/FormField';
import { useSecurity } from '../../hooks/useSecurity';

export function SecuritySettings() {
  const { mfaEnabled, setupMfa, verifyMfa, disableMfa } = useSecurity();
  const [showSetupModal, setShowSetupModal] = useState(false);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [token, setToken] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSetup = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const { qrCode } = await setupMfa();
      setQrCode(qrCode);
      setShowSetupModal(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to setup MFA');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    if (!token) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const success = await verifyMfa(token);
      if (success) {
        setShowSetupModal(false);
      } else {
        setError('Invalid verification code');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to verify MFA');
    } finally {
      setLoading(false);
    }
  };

  const handleDisable = async () => {
    if (!token) return;
    
    try {
      setLoading(true);
      setError(null);
      
      await disableMfa(token);
      setShowSetupModal(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to disable MFA');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-gold-400/10 rounded-full flex items-center justify-center">
          <Shield className="w-6 h-6 text-gold-400" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">
            Twee-factor authenticatie
          </h3>
          <p className="text-sm text-gray-400">
            Extra beveiliging voor je account
          </p>
        </div>
      </div>

      {error && (
        <Alert type="error" className="mb-4">
          {error}
        </Alert>
      )}

      <Button
        onClick={mfaEnabled ? () => setShowSetupModal(true) : handleSetup}
        disabled={loading}
        variant="secondary"
      >
        {mfaEnabled ? 'MFA uitschakelen' : 'MFA inschakelen'}
      </Button>

      <Modal
        isOpen={showSetupModal}
        onClose={() => setShowSetupModal(false)}
        title={mfaEnabled ? 'MFA uitschakelen' : 'MFA instellen'}
      >
        <div className="space-y-4">
          {!mfaEnabled && qrCode && (
            <div className="flex justify-center mb-4">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrCode)}`}
                alt="QR Code for 2FA"
                className="border-4 border-white rounded-lg"
              />
            </div>
          )}
          
          <p className="text-gray-300 text-sm">
            {mfaEnabled 
              ? 'Voer je authenticatiecode in om MFA uit te schakelen'
              : 'Scan de QR-code met je authenticator app en voer de verificatiecode in'
            }
          </p>

          <FormField label="Verificatiecode" name="token">
            <input
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="000000"
              className="w-full px-4 py-2 bg-dark-800/50 border border-gold-500/20 rounded-md text-white placeholder-gray-400 focus:border-gold-500 focus:ring-gold-500"
            />
          </FormField>

          <div className="flex justify-end gap-3 mt-6">
            <Button
              variant="secondary"
              onClick={() => setShowSetupModal(false)}
            >
              Annuleren
            </Button>
            <Button
              onClick={mfaEnabled ? handleDisable : handleVerify}
              disabled={!token || loading}
            >
              {mfaEnabled ? 'Uitschakelen' : 'Verifiëren'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}