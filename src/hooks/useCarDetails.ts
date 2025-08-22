import { useState, useEffect } from 'react';
import { db } from '../lib/database/storage';
import type { CarListing } from '../types/cars';

export function useCarDetails(id: string) {
  const [car, setCar] = useState<CarListing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCar() {
      try {
        setLoading(true);
        setError(null);

        const car = db.findOne('cars', { id });

        if (!car) {
          throw new Error('Car not found');
        }

        setCar({
          id: car.id,
          brand: car.brand,
          model: car.model,
          year: car.year,
          monthlyPrice: car.monthlyPrice,
          remainingMonths: car.remainingMonths,
          mileageLimit: car.mileageLimit,
          image: car.imageUrl || 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=800&q=80',
          description: car.description,
          licensePlate: car.licensePlate
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred while fetching the car');
      } finally {
        setLoading(false);
      }
    }

    fetchCar();
  }, [id]);

  return { car, loading, error };
}