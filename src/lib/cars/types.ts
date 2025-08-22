export interface Car {
  id: string;
  userId: string;
  brand: string;
  model: string;
  year: number;
  monthlyPrice: number;
  remainingMonths: number;
  mileageLimit: number;
  description: string;
  licensePlate: string;
  imageUrl: string;
  status: CarStatus;
  listingEndsAt: string;
  createdAt: string;
  updatedAt: string;
}

export type CarStatus = 'active' | 'expired' | 'reserved' | 'sold';

export interface CarFilters {
  search?: string;
  brands?: string[];
  yearFrom?: string;
  yearTo?: string;
  priceMin?: string;
  priceMax?: string | null;
  status?: CarStatus;
}

export interface CarSortOptions {
  field: keyof Car;
  direction: 'asc' | 'desc';
}