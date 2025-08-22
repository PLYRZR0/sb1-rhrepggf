import { request } from '../api';
import type { CarListing } from '../../types/cars';

export async function getFavorites() {
  return request<CarListing[]>('/favorites');
}

export async function addFavorite(carId: string) {
  return request('/favorites', {
    method: 'POST',
    body: JSON.stringify({ carId }),
  });
}

export async function removeFavorite(carId: string) {
  return request(`/favorites/${carId}`, {
    method: 'DELETE',
  });
}