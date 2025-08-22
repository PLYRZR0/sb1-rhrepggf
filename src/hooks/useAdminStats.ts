import { useState, useEffect } from 'react';
import { db } from '../lib/database/storage';
import type { AdminStats } from '../types/admin';

export function useAdminStats() {
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalListings: 0,
    totalMessages: 0,
    activeUsers: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStats() {
      try {
        setLoading(true);
        setError(null);

        const users = db.find('users', {});
        const listings = db.find('cars', {});
        const messages = db.find('chat_messages', {});
        const activeUsers = users.filter(u => 
          new Date(u.lastLogin || 0) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
        );

        setStats({
          totalUsers: users.length,
          totalListings: listings.length,
          totalMessages: messages.length,
          activeUsers: activeUsers.length
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Er is een fout opgetreden');
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  return { stats, loading, error };
}