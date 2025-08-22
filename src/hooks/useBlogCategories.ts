import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { cache } from '../utils/cache';
import type { BlogCategory } from '../types/blog';

export function useBlogCategories() {
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCategories() {
      try {
        setLoading(true);
        setError(null);

        // Check cache first
        const cachedCategories = cache.get<BlogCategory[]>('blog:categories');
        
        if (cachedCategories) {
          setCategories(cachedCategories);
          setLoading(false);
          return;
        }

        const { data, error: fetchError } = await supabase
          .from('blog_categories')
          .select('*')
          .order('name');

        if (fetchError) throw fetchError;

        const transformedCategories = data.map((category): BlogCategory => ({
          id: category.id,
          name: category.name,
          slug: category.slug,
          description: category.description
        }));

        setCategories(transformedCategories);
        cache.set('blog:categories', transformedCategories, 30); // Cache for 30 minutes

      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load categories');
      } finally {
        setLoading(false);
      }
    }

    fetchCategories();
  }, []);

  return { categories, loading, error };
}