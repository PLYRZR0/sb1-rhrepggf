import { useState, useEffect } from 'react';
import { db } from '../lib/database/storage';
import { cache } from '../utils/cache';
import type { Testimonial, TestimonialFilters } from '../types/testimonials';

export function useTestimonials(filters?: TestimonialFilters) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTestimonials() {
      try {
        setLoading(true);
        setError(null);

        // Check cache first
        const cacheKey = `testimonials:${JSON.stringify(filters)}`;
        const cachedData = cache.get<Testimonial[]>(cacheKey);
        
        if (cachedData) {
          setTestimonials(cachedData);
          setLoading(false);
          return;
        }

        let testimonials = db.find<Testimonial>('testimonials', {});

        if (filters?.minRating) {
          testimonials = testimonials.filter(t => t.rating >= filters.minRating);
        }

        if (filters?.maxItems) {
          testimonials = testimonials.slice(0, filters.maxItems);
        }

        // Sort by creation date descending
        testimonials.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );

        // Apply max items limit
        if (filters?.maxItems) {
          testimonials = testimonials.slice(0, filters.maxItems);
        }

        // If no testimonials exist yet, create some initial ones
        if (testimonials.length === 0) {
          testimonials = [
            {
              id: crypto.randomUUID(),
              authorName: 'John Doe',
              authorTitle: 'Tevreden Klant',
              content: 'Geweldige ervaring met EliteLease! Het proces was simpel en transparant.',
              rating: 5,
              createdAt: new Date().toISOString()
            },
            {
              id: crypto.randomUUID(), 
              authorName: 'Jane Smith',
              authorTitle: 'Zakelijke Klant',
              content: 'Perfect voor ons bedrijf. Snelle service en professionele aanpak.',
              rating: 4,
              createdAt: new Date().toISOString()
            }
          ];
          testimonials.forEach(t => db.insert('testimonials', t));
        }

        setTestimonials(testimonials);
        cache.set(cacheKey, testimonials, 5); // Cache for 5 minutes

      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load testimonials');
      } finally {
        setLoading(false);
      }
    }

    fetchTestimonials();
  }, [filters?.minRating, filters?.maxItems]);

  return { testimonials, loading, error };
}