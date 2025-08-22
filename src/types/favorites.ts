export interface Favorite {
  id: string;
  user_id: string;
  car_id: string;
  created_at: string;
}

export interface FavoriteButtonState {
  isFavorite: boolean;
  loading: boolean;
  error: string | null;
  toggleFavorite: () => Promise<void>;
}