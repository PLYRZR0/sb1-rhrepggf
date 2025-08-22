import { db } from '../database/storage';
import { DatabaseError, DB_ERRORS } from '../database/errors';
import type { Car, CarFilters, CarSortOptions } from './types';

export async function getCars(
  filters: CarFilters = {},
  sort: CarSortOptions = { field: 'createdAt', direction: 'desc' }
): Promise<Car[]> {
  let cars = db.getCollection<Car>('cars');

  // Apply filters
  if (filters.search) {
    const search = filters.search.toLowerCase();
    cars = cars.filter(car =>
      car.brand.toLowerCase().includes(search) ||
      car.model.toLowerCase().includes(search) ||
      car.licensePlate.toLowerCase().includes(search)
    );
  }

  if (filters.brands?.length) {
    cars = cars.filter(car => filters.brands?.includes(car.brand));
  }

  if (filters.yearFrom) {
    cars = cars.filter(car => car.year >= filters.yearFrom!);
  }

  if (filters.yearTo) {
    cars = cars.filter(car => car.year <= filters.yearTo!);
  }

  if (filters.priceMin) {
    cars = cars.filter(car => car.monthlyPrice >= filters.priceMin!);
  }

  if (filters.priceMax) {
    cars = cars.filter(car => car.monthlyPrice <= filters.priceMax!);
  }

  if (filters.status) {
    cars = cars.filter(car => car.status === filters.status);
  }

  // Apply sorting
  cars.sort((a, b) => {
    const aVal = a[sort.field];
    const bVal = b[sort.field];
    return sort.direction === 'asc' ? 
      aVal > bVal ? 1 : -1 :
      aVal < bVal ? 1 : -1;
  });

  return cars;
}

export async function getCar(id: string): Promise<Car | null> {
  return db.findOne<Car>('cars', { id });
}

export async function createCar(data: Omit<Car, 'id' | 'createdAt' | 'updatedAt'>): Promise<Car> {
  const now = new Date().toISOString();
  
  return db.insert<Car>('cars', {
    ...data,
    createdAt: now,
    updatedAt: now
  });
}

export async function updateCar(id: string, data: Partial<Car>): Promise<Car> {
  const car = await getCar(id);
  if (!car) {
    throw new DatabaseError(
      'Car not found',
      DB_ERRORS.NOT_FOUND
    );
  }

  const updated = db.update<Car>('cars', id, {
    ...data,
    updatedAt: new Date().toISOString()
  });

  if (!updated) {
    throw new DatabaseError(
      'Failed to update car',
      DB_ERRORS.NOT_FOUND
    );
  }

  return updated;
}

export async function deleteCar(id: string): Promise<void> {
  const deleted = db.delete('cars', id);
  if (!deleted) {
    throw new DatabaseError(
      'Car not found',
      DB_ERRORS.NOT_FOUND
    );
  }
}