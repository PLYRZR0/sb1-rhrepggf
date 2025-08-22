import { useState } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Alert } from '../ui/Alert';
import { Modal } from '../ui/Modal';
import { useAuth } from '../../lib/auth/hooks';
import { exportUserData, deleteUserData } from '../../lib/security/gdpr';

export function GdprControls() {
  const { user, signOut } = useAuth();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExport = async () => {
    if (!user) return;

    try {
      setLoading(true);
      setError(null);

      const data = await exportUserData(user.id);
      
      // Create and download file
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `user-data-${new Date().toISOString()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export data');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!user) return;

    try {
      setLoading(true);
      setError(null);

      await deleteUserData(user.id);
      await signOut();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete account');
    } finally {
      setLoading(false);
      setShowDeleteModal(false);
    }
  };

  return (
    <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-white mb-4">
        Privacy Rechten
      </h3>

      {error && (
        <Alert type="error" className="mb-4">
          {error}
        </Alert>
      )}

      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-medium text-gray-300 mb-2">
            Gegevens Exporteren
          </h4>
          <p className="text-sm text-gray-400 mb-3">
            Download een kopie van al je persoonlijke gegevens
          </p>
          <Button
            onClick={handleExport}
            disabled={loading}
            variant="secondary"
            className="flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Gegevens Downloaden
          </Button>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-300 mb-2">
            Account Verwijderen
          </h4>
          <p className="text-sm text-gray-400 mb-3">
            Verwijder je account en alle bijbehorende gegevens permanent
          </p>
          <Button
            onClick={() => setShowDeleteModal(true)}
            disabled={loading}
            variant="secondary"
            className="flex items-center gap-2 !from-red-600 !to-red-500"
          >
            <Trash2 className="w-4 h-4" />
            Account Verwijderen
          </Button>
        </div>
      </div>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Account Verwijderen"
      >
        <div className="space-y-4">
          <p className="text-gray-300">
            Weet je zeker dat je je account wilt verwijderen? Deze actie kan niet ongedaan worden gemaakt.
          </p>

          <div className="flex justify-end gap-3">
            <Button
              variant="secondary"
              onClick={() => setShowDeleteModal(false)}
            >
              Annuleren
            </Button>
            <Button
              onClick={handleDelete}
              disabled={loading}
              className="!from-red-600 !to-red-500"
            >
              Account Verwijderen
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}