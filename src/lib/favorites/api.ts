import { db } from '../database/storage';
import { DatabaseError, DB_ERRORS } from '../database/errors';
import type { Favorite } from './types';
import type { Car } from '../cars/types';

export async function getFavorites(userId: string): Promise<Car[]> {
  const favorites = db.find<Favorite>('favorites', { userId });
  const cars = db.getCollection<Car>('cars');
  
  return cars.filter(car => 
    favorites.some(fav => fav.carId === car.id)
  );
}

export async function addFavorite(userId: string, carId: string): Promise<void> {
  // Check if car exists
  const car = db.findOne<Car>('cars', { id: carId });
  if (!car) {
    throw new DatabaseError(
      'Car not found',
      DB_ERRORS.NOT_FOUND
    );
  }

  // Check if already favorited
  const existing = db.findOne<Favorite>('favorites', { userId, carId });
  if (existing) {
    throw new DatabaseError(
      'Car already in favorites',
      DB_ERRORS.DUPLICATE
    );
  }

  db.insert<Favorite>('favorites', {
    userId,
    carId,
    createdAt: new Date().toISOString()
  });
}

export async function removeFavorite(userId: string, carId: string): Promise<void> {
  const favorite = db.findOne<Favorite>('favorites', { userId, carId });
  if (!favorite) {
    throw new DatabaseError(
      'Favorite not found',
      DB_ERRORS.NOT_FOUND
    );
  }

  const deleted = db.delete('favorites', favorite.id);
  if (!deleted) {
    throw new DatabaseError(
      'Failed to remove favorite',
      DB_ERRORS.NOT_FOUND
    );
  }
}

export async function isFavorite(userId: string, carId: string): Promise<boolean> {
  const favorite = db.findOne<Favorite>('favorites', { userId, carId });
  return Boolean(favorite);
}