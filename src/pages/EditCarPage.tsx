import { useParams, Navigate } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { EditCarForm } from '../components/cars/EditCarForm';
import { useAuth } from '../lib/auth/hooks';

export default function EditCarPage() {
  const { user } = useAuth();
  const { id } = useParams<{ id: string }>();

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <Container>
      <div className="max-w-2xl mx-auto py-8">
        <h1 className="text-3xl font-bold text-white mb-8">Advertentie <span className="text-gold-400">Bewerken</span></h1>
        <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-6">
          <EditCarForm carId={id!} />
        </div>
      </div>
    </Container>
  );
}