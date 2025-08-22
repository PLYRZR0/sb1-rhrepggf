import { Search, SlidersHorizontal } from 'lucide-react';
import type { Filters as FiltersType } from '../../types/cars';

interface FiltersProps {
  filters: FiltersType;
  onFilterChange: (filters: FiltersType) => void;
}

export function Filters({ filters, onFilterChange }: FiltersProps) {
  const brands = ['Alle merken', 'Audi', 'BMW', 'Mercedes', 'Volkswagen'];
  const priceRanges = [
    { label: 'Elke prijs', value: '' },
    { label: 'Tot €300', value: '0-300' },
    { label: '€300 tot €500', value: '300-500' },
    { label: '€500 tot €750', value: '500-750' },
    { label: 'Vanaf €750', value: '750-999999' },
  ];

  return (
    <div className="bg-dark-800/50 backdrop-blur-sm rounded-lg border border-gold-500/10 p-6 mb-8">
      <div className="flex items-center gap-2 mb-6">
        <SlidersHorizontal className="w-5 h-5 text-gold-400" />
        <h2 className="text-lg font-semibold text-white">Filters</h2>
      </div>

      <div className="space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-400" />
          <input
            type="text"
            placeholder="Zoek auto's..."
            value={filters.search}
            onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
            className="w-full pl-10 pr-4 py-2 bg-dark-900/50 border border-gold-500/20 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
          />
        </div>

        {/* Brand Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Merk
          </label>
          <select
            value={filters.brand}
            onChange={(e) => onFilterChange({ ...filters, brand: e.target.value })}
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            {brands.map((brand) => (
              <option key={brand} value={brand === 'Alle merken' ? '' : brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Maandprijs
          </label>
          <select
            value={filters.priceRange}
            onChange={(e) => onFilterChange({ ...filters, priceRange: e.target.value })}
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            {priceRanges.map((range) => (
              <option key={range.label} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}