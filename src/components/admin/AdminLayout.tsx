import { Navigate, Outlet } from 'react-router-dom';
import { Container } from '../ui/Container';
import { AdminSidebar } from './AdminSidebar';
import { useAuth } from '../../lib/auth/hooks';
import { useProfile } from '../../hooks/useProfile';

export default function AdminLayout() {
  const { user } = useAuth();
  const { profile, loading } = useProfile();

  if (!user || loading) {
    return null;
  }

  if (!profile?.isAdmin) {
    return <Navigate to="/" replace />;
  }

  return (
    <Container>
      <div className="py-8">
        <div className="flex gap-8 text-white">
          <AdminSidebar />
          <div className="flex-1">
            <Outlet />
          </div>
        </div>
      </div>
    </Container>
  );
}