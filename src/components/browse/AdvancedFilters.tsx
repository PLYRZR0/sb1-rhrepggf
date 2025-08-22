import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { CAR_BRANDS } from '../../lib/cars/constants';
import type { CarFilters } from '../../lib/cars/types';

interface AdvancedFiltersProps {
  filters: CarFilters;
  onFilterChange: (filters: CarFilters) => void;
  onReset: () => void;
}

export function AdvancedFilters({ filters, onFilterChange, onReset }: AdvancedFiltersProps) {
  const years = Array.from({ length: 21 }, (_, i) => new Date().getFullYear() - i);
  
  const priceRanges = [
    { min: 0, max: 300, label: 'Tot €300' },
    { min: 300, max: 500, label: '€300 - €500' },
    { min: 500, max: 750, label: '€500 - €750' },
    { min: 750, max: null, label: 'Vanaf €750' }
  ];

  const hasActiveFilters = Object.values(filters).some(value => 
    Array.isArray(value) ? value.length > 0 : Boolean(value)
  );

  return (
    <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-gold-400" />
          <h2 className="text-lg font-semibold text-white">Filters</h2>
        </div>
        {hasActiveFilters && (
          <Button variant="secondary" onClick={onReset} className="text-sm">
            <X className="w-4 h-4 mr-2" />
            Reset filters
          </Button>
        )}
      </div>

      <div className="space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-400" />
          <input
            type="text"
            placeholder="Zoek op merk, model of kenteken..."
            value={filters.search}
            onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
            className="w-full pl-10 pr-4 py-2 bg-dark-800/50 border border-gold-500/20 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
          />
        </div>

        <div className="flex flex-col gap-6">
          {/* Brands */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Merk
            </label>
            <select
              value={filters.brands?.[0] || ''}
              onChange={(e) => onFilterChange({ ...filters, brands: e.target.value ? [e.target.value] : [] })}
              className="w-full bg-dark-800/50 border border-gold-500/20 rounded-md p-2 text-white focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
            >
              <option value="">Alle merken</option>
              {CAR_BRANDS.map(brand => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          {/* Years */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Bouwjaar
            </label>
            <div className="flex gap-2">
              <select
                value={filters.yearFrom}
                onChange={(e) => onFilterChange({ ...filters, yearFrom: e.target.value })}
                className="w-1/2 bg-dark-800/50 border border-gold-500/20 rounded-md p-2 text-white focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
              >
                <option value="">Van</option>
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
              <select
                value={filters.yearTo}
                onChange={(e) => onFilterChange({ ...filters, yearTo: e.target.value })}
                className="w-1/2 bg-dark-800/50 border border-gold-500/20 rounded-md p-2 text-white focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
              >
                <option value="">Tot</option>
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Maandprijs
            </label>
            <select
              value={`${filters.priceMin}-${filters.priceMax}`}
              onChange={(e) => {
                const [min, max] = e.target.value.split('-');
                onFilterChange({ 
                  ...filters, 
                  priceMin: min, 
                  priceMax: max === 'null' ? null : max 
                });
              }}
              className="w-full bg-dark-800/50 border border-gold-500/20 rounded-md p-2 text-white focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
            >
              <option value="-">Alle prijzen</option>
              {priceRanges.map(range => (
                <option 
                  key={range.label} 
                  value={`${range.min}-${range.max}`}
                >
                  {range.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}