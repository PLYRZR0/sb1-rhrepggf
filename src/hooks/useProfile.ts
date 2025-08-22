import { useState, useEffect } from 'react';
import { useAuth } from '../lib/auth/hooks';
import { db } from '../lib/database/storage';
import type { Profile } from '../lib/profile/types';

export function useProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProfile() {
      if (!user) {
        setProfile(null);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = db.findOne<Profile>('profiles', { userId: user.id });
        setProfile(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [user]);

  const updateUserProfile = async (data: Partial<Profile>) => {
    if (!user) return;

    try {
      setLoading(true);
      setError(null);
      const updated = db.update<Profile>('profiles', profile?.id || '', data);
      if (updated) {
        setProfile(updated);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update profile');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    profile,
    loading,
    error,
    updateProfile: updateUserProfile
  };
}