import { useState, useEffect } from 'react';
import { useAuth } from '../../lib/auth/hooks';
import { db } from '../../lib/database/storage';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { DeleteConfirmation } from '../ui/DeleteConfirmation';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { Modal } from '../ui/Modal';
import { AuthForm } from '../auth/AuthForm';
import { Alert } from '../ui/Alert';
import { PlusCircle } from 'lucide-react';
import type { User } from '../../types/auth';

export function UsersTab() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showAddUserModal, setShowAddUserModal] = useState(false);

  useEffect(() => {
    async function loadUsers() {
      try {
        setLoading(true);
        setError(null);

        const allUsers = db.getCollection<User>('users');
        setUsers(allUsers);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load users');
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  const handleUpdateRole = async (userId: string, newRole: 'admin' | 'beheerder' | 'gebruiker') => {
    try {
      const updated = db.update<User>('users', userId, { role: newRole });
      if (updated) {
        setUsers(prev => prev.map(user => 
          user.id === userId ? { ...user, role: newRole } : user
        ));
      }
    } catch (err) {
      setError('Fout bij het bijwerken van de gebruikersrol');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      const success = db.delete('users', deleteId);
      if (success) {
        setUsers(prev => prev.filter(user => user.id !== deleteId));
      }
      setDeleteId(null);
    } catch (err) {
      setError('Fout bij het verwijderen van de gebruiker');
    }
  };

  const handleAddUserSuccess = () => {
    setShowAddUserModal(false);
    // Refresh users list
    const allUsers = db.getCollection<User>('users');
    setUsers(allUsers);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">
          Gebruikers <span className="text-primary-900">Beheer</span>
        </h2>
        {currentUser?.role === 'admin' && (
          <Button
            variant="primary"
            onClick={() => setShowAddUserModal(true)}
            className="flex items-center gap-2"
          >
            <PlusCircle className="w-5 h-5" />
            Gebruiker Toevoegen
          </Button>
        )}
      </div>

      {error && (
        <Alert type="error">
          {error}
        </Alert>
      )}

      <div className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-primary-500/10">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-900 uppercase tracking-wider">
                  Gebruiker
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-900 uppercase tracking-wider">
                  Rol
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-900 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-900 uppercase tracking-wider">
                  Lid sinds
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-900 uppercase tracking-wider">
                  Acties
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary-500/10">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-white">{user.email}</div>
                    <div className="text-sm text-gray-400">{user.username}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {currentUser?.role === 'admin' ? (
                      <select
                        value={user.role}
                        onChange={(e) => handleUpdateRole(user.id, e.target.value as 'admin' | 'beheerder' | 'gebruiker')}
                        className="bg-secondary-800/50 border border-primary-500/20 rounded-md px-3 py-1 text-sm text-white focus:border-primary-500 focus:ring-primary-500"
                      >
                        <option value="gebruiker">Gebruiker</option>
                        <option value="beheerder">Beheerder</option>
                        <option value="admin">Admin</option>
                      </select>
                    ) : (
                      <Badge
                        variant={
                          user.role === 'admin'
                            ? 'success'
                            : user.role === 'beheerder'
                            ? 'warning'
                            : 'info'
                        }
                      >
                        {user.role}
                      </Badge>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant="success">Actief</Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {currentUser?.role === 'admin' && user.id !== currentUser.id && (
                      <Button
                        variant="secondary"
                        onClick={() => setDeleteId(user.id)}
                        className="text-sm !from-red-600 !to-red-500"
                      >
                        Verwijderen
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <Modal
        isOpen={showAddUserModal}
        onClose={() => setShowAddUserModal(false)}
        title="Nieuwe Gebruiker Toevoegen"
      >
        <AuthForm 
          mode="signup" 
          onModeChange={() => {}} 
          onSuccess={handleAddUserSuccess}
        />
      </Modal>

      <DeleteConfirmation
        isOpen={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Gebruiker verwijderen"
        message="Weet je zeker dat je deze gebruiker wilt verwijderen? Deze actie kan niet ongedaan worden gemaakt."
      />
    </div>
  );
}