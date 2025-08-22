import { request } from '../api';
import type { CarListing } from '../../types/cars';

export async function getCars(filters: any = {}) {
  return request<CarListing[]>('/cars', {
    method: 'GET',
    body: JSON.stringify(filters),
  });
}

export async function getCar(id: string) {
  return request<CarListing>(`/cars/${id}`);
}

export async function createCar(car: Partial<CarListing>) {
  return request<CarListing>('/cars', {
    method: 'POST',
    body: JSON.stringify(car),
  });
}

export async function updateCar(id: string, car: Partial<CarListing>) {
  return request<CarListing>(`/cars/${id}`, {
    method: 'PUT',
    body: JSON.stringify(car),
  });
}

export async function deleteCar(id: string) {
  return request(`/cars/${id}`, {
    method: 'DELETE',
  });
}