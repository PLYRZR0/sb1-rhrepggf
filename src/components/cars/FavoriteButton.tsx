import { Heart } from 'lucide-react';
import { useFavoriteButton } from '../../hooks/useFavoriteButton';
import { useAuth } from '../../lib/auth/hooks';
import { Alert } from '../ui/Alert';
import { useNavigate } from 'react-router-dom';

interface FavoriteButtonProps {
  carId: string;
  className?: string;
}

export function FavoriteButton({ carId, className = '' }: FavoriteButtonProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { isFavorite, loading, error, toggleFavorite } = useFavoriteButton(carId);

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      navigate('/auth');
      return;
    }

    await toggleFavorite();
  };

  if (error) {
    return (
      <Alert type="error" className="mb-4">
        {error}
      </Alert>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`group relative p-2 rounded-full transition-all ${loading ? 'animate-pulse' : ''} ${
        isFavorite
          ? 'bg-gold-400/20 hover:bg-gold-400/30'
          : 'bg-dark-900/50 hover:bg-dark-900/70'
      } ${className}`}
    >
      <Heart
        className={`w-5 h-5 transition-colors ${
          isFavorite ? 'text-gold-400' : 'text-gray-400 group-hover:text-gold-400'
        }`}
        fill={isFavorite ? 'currentColor' : 'none'}
      />
    </button>
  );
}