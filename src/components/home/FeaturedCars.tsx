import { Car, ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Link } from 'react-router-dom';
import { useCars } from '../../hooks/useCars';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { LazyImage } from '../ui/LazyImage';

export function FeaturedCars() {
  const { cars, loading } = useCars({
    filters: { status: 'active' },
    sort: { field: 'createdAt', direction: 'desc' },
    initialLoad: true
  });

  const featuredCars = cars.slice(0, 3);

  return (
    <section className="py-16 bg-secondary-900/95">
      <Container>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">
            Onze <span className="text-primary-900">Voorraad</span>
          </h2>
          <Link to="/browse" className="flex items-center gap-2 text-primary-900 hover:text-primary-700">
            Volledige voorraad <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="lg" />
          </div>
        ) : featuredCars.length === 0 ? (
          <div className="text-center py-12 bg-secondary-800/50 backdrop-blur-sm border border-primary-500/10 rounded-lg">
            <p className="text-gray-400">
              Momenteel geen auto's in voorraad. Neem contact op voor beschikbaarheid.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCars.map((car) => (
              <Link
                key={car.id}
                to={`/cars/${car.id}`}
                className="group bg-secondary-800/50 backdrop-blur-sm rounded-lg border border-primary-500/10 overflow-hidden hover:border-primary-500/30 transition-all"
              >
                <div className="aspect-[16/9] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary-900 via-transparent to-transparent" />
                  <LazyImage
                    src={car.imageUrl}
                    alt={`${car.brand} ${car.model}`}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Car className="w-5 h-5 text-primary-900" />
                    <h3 className="font-semibold text-white">
                      {car.brand} {car.model}
                    </h3>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <div>
                      <p className="text-sm text-gray-400">Verkoopprijs</p>
                      <p className="text-lg font-semibold text-primary-900">€{car.monthlyPrice}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-400">Bouwjaar</p>
                      <p className="text-lg font-semibold text-white">{car.year}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}