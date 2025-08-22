import { Car as CarIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FavoriteButton } from '../cars/FavoriteButton';
import { LazyImage } from '../ui/LazyImage';
import type { Car } from '../../types/cars';

interface CarGridProps {
  cars: Car[];
}

export function CarGrid({ cars }: CarGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cars.map((car) => (
        <Link
          key={car.id}
          to={`/cars/${car.id}`}
          className="group bg-dark-800/50 backdrop-blur-sm rounded-lg border border-gold-500/10 overflow-hidden hover:border-gold-500/30 transition-all"
        >
          <div className="aspect-[16/9] relative overflow-hidden">
            <FavoriteButton
              carId={car.id}
              className="absolute top-2 right-2 z-10"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent" />
            <LazyImage
              src={car.imageUrl}
              alt={`${car.brand} ${car.model}`}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
              placeholderClassName="aspect-[16/9]"
            />
          </div>
          <div className="p-6">
            <div className="flex items-center gap-2 mb-2">
              <CarIcon className="w-5 h-5 text-gold-400" />
              <h3 className="font-semibold text-white mb-2">
                {car.brand} {car.model}
              </h3>
            </div>
            <div className="mb-4">
              <p className="text-sm text-gray-400 mb-1">Beschrijving</p>
              <p className="text-white">{car.description}</p>
            </div>
            <div className="flex justify-between items-center mt-4">
              <div>
                <p className="text-sm text-gray-400">Maandelijks bedrag</p>
                <p className="text-lg font-semibold text-gold-400">€{car.monthlyPrice}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">Resterende looptijd</p>
                <p className="text-lg font-semibold text-white">{car.remainingMonths} maanden</p>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}