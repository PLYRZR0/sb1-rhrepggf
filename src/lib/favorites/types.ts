export interface Favorite {
  id: string;
  userId: string;
  carId: string;
  createdAt: string;
}

export interface FavoriteState {
  isFavorite: boolean;
  loading: boolean;
  error: string | null;
  toggleFavorite: () => Promise<void>;
}