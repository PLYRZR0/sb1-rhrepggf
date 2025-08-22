import { Container } from '../components/ui/Container';
import { DashboardTabs } from '../components/dashboard/DashboardTabs';
import { DashboardStats } from '../components/dashboard/DashboardStats';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../lib/auth/hooks';

export function DashboardPage() {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <Container>
      <div className="py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
        <DashboardStats />
        <DashboardTabs />
      </div>
    </Container>
  );
}