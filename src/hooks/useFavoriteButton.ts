import { useState, useEffect } from 'react';
import { useAuth } from '../lib/auth/hooks';
import { isFavorite, addFavorite, removeFavorite } from '../lib/favorites/api';
import type { FavoriteState } from '../lib/favorites/types';

export function useFavoriteButton(carId: string): FavoriteState {
  const { user } = useAuth();
  const [state, setState] = useState({
    isFavorite: false,
    loading: true,
    error: null as string | null
  });

  useEffect(() => {
    async function checkFavorite() {
      if (!user) {
        setState(prev => ({ ...prev, loading: false }));
        return;
      }

      try {
        const result = await isFavorite(user.id, carId);
        setState(prev => ({ ...prev, isFavorite: result, loading: false }));
      } catch (err) {
        setState(prev => ({
          ...prev,
          error: err instanceof Error ? err.message : 'Failed to check favorite status',
          loading: false
        }));
      }
    }

    checkFavorite();
  }, [user, carId]);

  const toggleFavorite = async () => {
    if (!user) return;

    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      
      if (state.isFavorite) {
        await removeFavorite(user.id, carId);
      } else {
        await addFavorite(user.id, carId);
      }

      setState(prev => ({
        ...prev,
        isFavorite: !prev.isFavorite,
        loading: false
      }));
    } catch (err) {
      setState(prev => ({
        ...prev,
        error: err instanceof Error ? err.message : 'Failed to update favorite',
        loading: false
      }));
    }
  };

  return {
    ...state,
    toggleFavorite
  };
}