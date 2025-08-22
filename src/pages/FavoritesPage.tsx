import { Container } from '../components/ui/Container';
import { CarGrid } from '../components/browse/CarGrid';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { Alert } from '../components/ui/Alert';
import { Heart } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';
import { useAuth } from '../lib/auth/hooks';
import { Navigate } from 'react-router-dom';
import { MetaTags } from '../components/seo/MetaTags';

export default function FavoritesPage() {
  const { user } = useAuth();
  const { favorites, loading, error } = useFavorites();

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <Container>
      <MetaTags
        title="Mijn Favorieten"
        description="Bekijk je favoriete auto's en lease overnames op EliteLease."
      />

      <div className="py-12">
        <h1 className="text-3xl font-bold text-white mb-8">
          Mijn <span className="text-gold-400">Favorieten</span>
        </h1>

        {loading ? (
          <div className="text-center py-12">
            <LoadingSpinner size="lg" className="mx-auto" />
            <p className="mt-4 text-gray-400">Favorieten laden...</p>
          </div>
        ) : error ? (
          <Alert type="error">
            {error}
          </Alert>
        ) : favorites.length === 0 ? (
          <div className="text-center py-12 bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg">
            <Heart className="w-12 h-12 text-gold-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">
              Nog Geen Favorieten
            </h3>
            <p className="text-gray-400">
              Voeg auto's toe aan je favorieten om ze hier terug te vinden
            </p>
          </div>
        ) : (
          <CarGrid cars={favorites} />
        )}
      </div>
    </Container>
  );
}