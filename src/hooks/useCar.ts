import { useState, useEffect } from 'react';
import { getCar } from '../lib/cars/api';
import type { Car } from '../lib/cars/types';

export function useCar(id: string) {
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadCar() {
      try {
        setLoading(true);
        setError(null);
        const data = await getCar(id);
        setCar(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load car');
      } finally {
        setLoading(false);
      }
    }

    loadCar();
  }, [id]);

  return { car, loading, error };
}