import { useParams } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { CarDetails } from '../components/cars/CarDetails';
import { ContactForm } from '../components/cars/ContactForm';
import { ProductSchema } from '../components/seo/ProductSchema';
import { MetaTags } from '../components/seo/MetaTags';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { useCarDetails } from '../hooks/useCarDetails';

export default function CarDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { car, loading, error } = useCarDetails(id!);

  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: "Auto's", href: '/browse' },
    { name: car ? `${car.brand} ${car.model}` : 'Details', href: `/cars/${id}` }
  ];

  if (error) {
    return (
      <Container>
        <div className="max-w-4xl mx-auto py-12">
          <div className="bg-red-900/20 text-red-400 p-4 rounded-lg border border-red-500/20">
            {error}
          </div>
        </div>
      </Container>
    );
  }

  if (loading) {
    return (
      <Container>
        <div className="max-w-4xl mx-auto py-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-2 border-gold-400 border-t-transparent mx-auto"></div>
          <p className="mt-4 text-gray-400">Auto details laden...</p>
        </div>
      </Container>
    );
  }

  if (!car) {
    return (
      <Container>
        <div className="max-w-4xl mx-auto py-12">
          <div className="bg-yellow-900/20 text-yellow-400 p-4 rounded-lg border border-yellow-500/20">
            Auto niet gevonden
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      {car && (
        <>
          <MetaTags
            title={`${car.brand} ${car.model} ${car.year}`}
            description={`${car.brand} ${car.model} uit ${car.year} beschikbaar voor lease overname. Maandprijs: €${car.monthlyPrice}, ${car.remainingMonths} maanden resterend.`}
            image={car.image}
          />
          <ProductSchema car={car} />
        </>
      )}
      <Breadcrumbs items={breadcrumbs} />
      <div className="max-w-4xl mx-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <CarDetails car={car} />
          </div>
          <div className="lg:col-span-1">
            <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-6">
              <ContactForm carId={car.id} />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}