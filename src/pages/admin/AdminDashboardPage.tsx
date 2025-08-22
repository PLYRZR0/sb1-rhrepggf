import { useAdminStats } from '../../hooks/useAdminStats';
import { Users, Car, MessageCircle, UserCheck } from 'lucide-react';

export default function AdminDashboardPage() {
  const { stats, loading, error } = useAdminStats();

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow-sm animate-pulse">
            <div className="h-8 w-8 bg-gray-200 rounded-full mb-4" />
            <div className="h-6 w-24 bg-gray-200 rounded mb-2" />
            <div className="h-4 w-16 bg-gray-200 rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 p-4 rounded-lg">
        Er is een fout opgetreden bij het laden van de statistieken
      </div>
    );
  }

  const items = [
    {
      label: 'Totaal gebruikers',
      value: stats.totalUsers,
      icon: Users,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      label: 'Actieve gebruikers',
      value: stats.activeUsers,
      icon: UserCheck,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      label: 'Totaal advertenties',
      value: stats.totalListings,
      icon: Car,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100'
    },
    {
      label: 'Totaal berichten',
      value: stats.totalMessages,
      icon: MessageCircle,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    }
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="bg-white p-6 rounded-lg shadow-sm">
              <div className={`w-12 h-12 ${item.bg} rounded-full flex items-center justify-center mb-4`}>
                <Icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <p className="text-2xl font-semibold text-gray-900">{item.value}</p>
              <p className="text-sm text-gray-500">{item.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}