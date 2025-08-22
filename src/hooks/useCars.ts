import { useState, useEffect } from 'react';
import { getCars } from '../lib/cars/api';
import type { Car, CarFilters, CarSortOptions } from '../lib/cars/types';

interface UseCarOptions {
  filters?: CarFilters;
  sort?: CarSortOptions;
  initialLoad?: boolean;
}

export function useCars({ 
  filters, 
  sort,
  initialLoad = true 
}: UseCarOptions = {}) {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(initialLoad);
  const [error, setError] = useState<string | null>(null);

  const loadCars = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getCars(filters, sort);
      setCars(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load cars');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialLoad) {
      loadCars();
    }
  }, [
    filters?.search,
    filters?.brands?.join(','),
    filters?.yearFrom,
    filters?.yearTo,
    filters?.priceMin,
    filters?.priceMax,
    filters?.status,
    sort?.field,
    sort?.direction
  ]);

  return {
    cars,
    loading,
    error,
    refresh: loadCars
  };
}