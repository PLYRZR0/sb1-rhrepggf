import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { cache } from '../utils/cache';

export function useBlogTags() {
  const [tags, setTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTags() {
      try {
        setLoading(true);
        setError(null);

        // Check cache first
        const cachedTags = cache.get<string[]>('blog:tags');
        
        if (cachedTags) {
          setTags(cachedTags);
          setLoading(false);
          return;
        }

        const { data, error: fetchError } = await supabase
          .from('blog_posts')
          .select('tags')
          .eq('published', true);

        if (fetchError) throw fetchError;

        // Flatten and deduplicate tags
        const uniqueTags = Array.from(
          new Set(
            data
              .flatMap((post) => post.tags)
              .filter(Boolean)
              .sort()
          )
        );

        setTags(uniqueTags);
        cache.set('blog:tags', uniqueTags, 30); // Cache for 30 minutes

      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load tags');
      } finally {
        setLoading(false);
      }
    }

    fetchTags();
  }, []);

  return { tags, loading, error };
}