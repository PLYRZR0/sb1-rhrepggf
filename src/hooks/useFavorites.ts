import { useState, useEffect } from 'react';
import { db } from '../lib/database/storage';
import { useAuth } from '../lib/auth/hooks';
import type { Car } from '../lib/cars/types';

export function useFavorites() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadFavorites() {
      if (!user) {
        setFavorites([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const userFavorites = db.find('favorites', { userId: user.id });
        const cars = db.find('cars', {});
        const favoriteCars = cars.filter(car => 
          userFavorites.some(fav => fav.carId === car.id)
        );
        setFavorites(favoriteCars);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load favorites');
      } finally {
        setLoading(false);
      }
    }

    loadFavorites();
  }, [user]);

  return { favorites, loading, error };
}