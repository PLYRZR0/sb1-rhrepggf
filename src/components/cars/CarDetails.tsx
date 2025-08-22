import { Car, Calendar, Gauge } from 'lucide-react';
import { ShareButton } from '../social/ShareButton';
import type { CarListing } from '../../types/cars';

interface CarDetailsProps {
  car: CarListing;
}

export function CarDetails({ car }: CarDetailsProps) {
  return (
    <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg overflow-hidden">
      <div className="aspect-[16/9] relative">
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent" />
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="object-cover w-full h-full"
        />
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Car className="w-6 h-6 text-gold-400" />
          <div className="flex items-center justify-between w-full gap-4">
            <h1 className="text-2xl font-bold text-white">
              {car.brand} {car.model}
            </h1>
            <ShareButton
              title={`${car.brand} ${car.model} ${car.year} - EliteLease`}
              description={`Maandprijs: €${car.monthlyPrice} | Looptijd: ${car.remainingMonths} maanden | ${car.description || ''}`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gold-400" />
            <div>
              <p className="text-sm text-gray-400">Bouwjaar</p>
              <p className="font-semibold text-white">{car.year}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Gauge className="w-5 h-5 text-gold-400" />
            <div>
              <p className="text-sm text-gray-400">Maandelijkse Kilometerstand</p>
              <p className="font-semibold text-white">{car.mileageLimit} km</p>
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-400">Kenteken</p>
            <p className="font-semibold text-white">{car.licensePlate}</p>
          </div>
        </div>

        <div className="flex justify-between items-center p-4 bg-dark-800/50 rounded-lg border border-gold-500/10 mb-8">
          <div>
            <p className="text-sm text-gray-400">Maandelijks Bedrag</p>
            <p className="text-2xl font-bold text-gold-400">€{car.monthlyPrice}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-400">Resterende Looptijd</p>
            <p className="text-2xl font-bold text-white">{car.remainingMonths} maanden</p>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-400 mb-2">Beschrijving</h2>
          <p className="text-white whitespace-pre-line">{car.description}</p>
        </div>
      </div>
    </div>
  );
}