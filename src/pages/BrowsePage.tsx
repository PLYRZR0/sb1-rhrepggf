import { useState } from 'react';
import { Container } from '../components/ui/Container';
import { CarGrid } from '../components/browse/CarGrid';
import { CarGridSkeleton } from '../components/browse/CarGridSkeleton';
import { AdvancedFilters } from '../components/browse/AdvancedFilters';
import { Pagination } from '../components/ui/Pagination';
import { MetaTags } from '../components/seo/MetaTags';
import { useCars } from '../hooks/useCars';
import type { CarFilters } from '../lib/cars/types';

export default function BrowsePage() {
  const [filters, setFilters] = useState<CarFilters>({});
  const [currentPage, setCurrentPage] = useState(1);
  const { cars, loading, error } = useCars({ 
    filters,
    initialLoad: true
  });

  const handleReset = () => {
    setFilters({});
    setCurrentPage(1);
  };

  return (
    <Container>
      <MetaTags
        title="Auto's Bekijken"
        description="Bekijk ons uitgebreide aanbod van lease overnames. Filter op merk, model, prijs en meer om de perfecte auto te vinden."
      />

      <div className="py-12">
        <h1 className="text-3xl font-bold text-white mb-8">
          Beschikbare <span className="text-gold-400">Auto's</span>
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <AdvancedFilters
              filters={filters}
              onFilterChange={setFilters}
              onReset={handleReset}
            />
          </div>
          
          <div className="lg:col-span-3">
            {error ? (
              <div className="bg-red-900/20 text-red-400 p-4 rounded-lg border border-red-500/20 mb-6">
                {error}
              </div>
            ) : loading ? (
              <CarGridSkeleton />
            ) : cars.length === 0 ? (
              <div className="text-center py-12 bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg">
                <p className="text-gray-400">Geen auto's gevonden die aan je criteria voldoen.</p>
              </div>
            ) : (
              <>
                <CarGrid cars={cars} />
                {cars.length > 0 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={Math.ceil(cars.length / 10)}
                    onPageChange={setCurrentPage}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}