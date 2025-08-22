import { Container } from '../components/ui/Container';
import { Car, MessageCircle, Clock, Euro } from 'lucide-react';
import { DashboardTabs } from '../components/dashboard/DashboardTabs';
import { db } from '../lib/database/storage';
import { useAuth } from '../lib/auth/hooks';
import { Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { MetaTags } from '../components/seo/MetaTags';

interface DashboardStats {
  activeListings: number;
  newMessages: number;
  expiringListings: number;
  totalValue: number;
}

export default function CustomerDashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    activeListings: 0,
    newMessages: 0,
    expiringListings: 0,
    totalValue: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      if (!user) return;

      try {
        setLoading(true);
        
        // Get active listings from local storage
        const activeListings = db.find('cars', car => 
          car.userId === user.id && car.status === 'active'
        );

        // Get unread messages for this user

        // Get expiring listings (within 7 days)
        const sevenDaysFromNow = new Date();
        sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7);
        
        const expiringListings = activeListings.filter(car => {
          const listingEndsAt = new Date(car.listingEndsAt);
          return listingEndsAt <= sevenDaysFromNow && listingEndsAt > new Date();
        });

        // Calculate total value safely
        const totalValue = activeListings.reduce((sum, car) => {
          const monthlyPrice = Number(car.monthlyPrice) || 0;
          const remainingMonths = Number(car.remainingMonths) || 0;
          return sum + (monthlyPrice * remainingMonths);
        }, 0);

        setStats({
          activeListings: activeListings.length,
          expiringListings: expiringListings.length,
          totalValue
        });
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        // Set default values on error
        setStats({
          activeListings: 0,
          expiringListings: 0,
          totalValue: 0
        });
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, [user]);

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <Container>
      <MetaTags
        title="Dashboard"
        description="Beheer je auto advertenties en bekijk berichten."
      />

      <div className="py-12">
        <h1 className="text-3xl font-bold text-white mb-8">
          Mijn <span className="text-primary-900">Dashboard</span>
        </h1>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 p-6 rounded-lg animate-pulse">
                <div className="w-12 h-12 bg-primary-400/10 rounded-full mb-4" />
                <div className="h-6 w-24 bg-secondary-800/50 rounded mb-2" />
                <div className="h-4 w-16 bg-secondary-800/50 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 p-6 rounded-lg hover:border-primary-500/30 transition-all">
              <div className="w-12 h-12 bg-primary-400/10 rounded-full flex items-center justify-center mb-4">
                <Car className="w-6 h-6 text-primary-900" />
              </div>
              <p className="text-2xl font-semibold text-white">{stats.activeListings}</p>
              <p className="text-sm text-gray-400">Actieve Advertenties</p>
            </div>

            <div className="bg-secondary-900/50 backdrop-blur-sm border border-primary-500/10 p-6 rounded-lg hover:border-primary-500/30 transition-all">
              <div className="w-12 h-12 bg-primary-400/10 rounded-full flex items-center justify-center mb-4">
                <Euro className="w-6 h-6 text-primary-900" />
              </div>
              <p className="text-2xl font-semibold text-white">€{stats.totalValue.toLocaleString()}</p>
              <p className="text-sm text-gray-400">Totale Waarde</p>
            </div>
          </div>
        )}

        <DashboardTabs />
      </div>
    </Container>
  );
}