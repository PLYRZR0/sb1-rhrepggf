import { Container } from '../components/ui/Container';
import { ListCarForm } from '../components/cars/ListCarForm';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../lib/auth/hooks';

export default function ListCarPage() {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <Container>
      <div className="max-w-2xl mx-auto py-8">
        <h1 className="text-3xl font-bold text-white mb-8">Auto <span className="text-gold-400">Adverteren</span></h1>
        <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-6">
          <ListCarForm />
        </div>
      </div>
    </Container>
  );
}