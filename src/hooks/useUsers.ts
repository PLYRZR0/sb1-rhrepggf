import { useState, useEffect } from 'react';
import { db } from '../lib/database/storage';
import type { User } from '../types/auth';

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadUsers() {
      try {
        setLoading(true);
        setError(null);
        const allUsers = db.find<User>('users', {});
        setUsers(allUsers);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load users');
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  const deleteUser = async (id: string) => {
    try {
      const success = db.delete('users', id);
      if (success) {
        setUsers(prev => prev.filter(user => user.id !== id));
      }
    } catch (err) {
      throw err;
    }
  };

  const updateUserRole = async (id: string, role: 'admin' | 'beheerder' | 'gebruiker') => {
    try {
      const updated = db.update<User>('users', id, { role });
      if (updated) {
        setUsers(prev => prev.map(user => 
          user.id === id ? { ...user, role } : user
        ));
      }
    } catch (err) {
      throw err;
    }
  };

  return { users, loading, error, deleteUser, updateUserRole };
}