import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Trash2, AlertCircle, Plus } from 'lucide-react';
import { Alert } from '../ui/Alert';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { DeleteConfirmation } from '../ui/DeleteConfirmation';
import { db } from '../../lib/database/storage';
import { useAuth } from '../../lib/auth/hooks';
import type { Car } from '../../lib/cars/types';

export function ListingsTab() {
  const { user } = useAuth();
  const [listings, setListings] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchListings() {
      if (!user) return;

      try {
        setLoading(true);
        setError(null);

        // Get user's cars from local storage
        const userCars = db.find<Car>('cars', car => car.userId === user.id);
        
        // Sort by creation date descending
        userCars.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );

        setListings(userCars);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Er is een fout opgetreden');
      } finally {
        setLoading(false);
      }
    }

    fetchListings();
  }, [user]);

  const getStatusBadge = (listing: Car) => {
    const now = new Date();
    const endsAt = new Date(listing.listingEndsAt);
    
    if (listing.status === 'sold') {
      return <Badge variant="success">Verkocht</Badge>;
    }
    
    if (listing.status === 'reserved') {
      return <Badge variant="warning">Gereserveerd</Badge>;
    }
    
    if (endsAt < now) {
      return <Badge variant="error">Verlopen</Badge>;
    }
    
    return <Badge variant="info">Actief</Badge>;
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      const success = db.delete('cars', deleteId);
      if (success) {
        setListings(prev => prev.filter(listing => listing.id !== deleteId));
      }
      setDeleteId(null);
    } catch (err) {
      setError('Fout bij het verwijderen van de advertentie');
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <LoadingSpinner size="lg" className="mx-auto" />
        <p className="mt-4 text-gray-400">Advertenties laden...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Alert type="error">
        {error}
      </Alert>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="text-center py-12 bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 rounded-lg">
        <AlertCircle className="w-12 h-12 text-primary-900 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-white mb-2">
          Nog Geen Advertenties
        </h3>
        <p className="text-gray-400 mb-6">
          Begin met het plaatsen van je eerste auto advertentie
        </p>
        <Link to="/list-car">
          <Button variant="primary" className="flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Auto Adverteren
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white">Mijn Advertenties</h2>
        <Link to="/list-car">
          <Button variant="primary" className="flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Nieuwe Auto
          </Button>
        </Link>
      </div>

      <div className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-primary-500/10">
            <thead className="bg-secondary-800/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-900 uppercase tracking-wider">
                  Auto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-900 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-900 uppercase tracking-wider">
                  Prijs
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-900 uppercase tracking-wider">
                  Acties
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary-500/10">
              {listings.map((listing) => (
                <tr key={listing.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0">
                        <img
                          className="h-10 w-10 rounded-lg object-cover"
                          src={listing.imageUrl || 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=100&q=80'}
                          alt=""
                        />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-white">
                          {listing.brand} {listing.model}
                        </div>
                        <div className="text-sm text-gray-400">
                          {listing.year} • {listing.licensePlate}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(listing)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-primary-900 font-semibold">€{listing.monthlyPrice}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-3">
                      <Link
                        to={`/cars/${listing.id}`}
                        className="text-primary-900 hover:text-primary-700 font-medium"
                      >
                        Bekijken
                      </Link>
                      <Link
                        to={`/edit-car/${listing.id}`}
                        className="text-primary-900 hover:text-primary-700"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => setDeleteId(listing.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <DeleteConfirmation
        isOpen={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Advertentie verwijderen"
        message="Weet je zeker dat je deze advertentie wilt verwijderen? Deze actie kan niet ongedaan worden gemaakt."
      />
    </div>
  );
}