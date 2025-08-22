import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { cache } from '../utils/cache';
import type { BlogPost } from '../types/blog';

export function useBlogPosts(category?: string, tags: string[] = []) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        setLoading(true);
        setError(null);

        // Check cache first
        const cacheKey = `blog:${category}:${tags.join(',')}`;
        const cachedPosts = cache.get<BlogPost[]>(cacheKey);
        
        if (cachedPosts) {
          setPosts(cachedPosts);
          setLoading(false);
          return;
        }

        let query = supabase
          .from('blog_posts')
          .select(`
            *,
            author:profiles (
              name:contact_email,
              avatar:avatar_url
            )
          `)
          .eq('published', true)
          .order('published_at', { ascending: false });

        if (category) {
          query = query.eq('category', category);
        }

        if (tags.length > 0) {
          query = query.contains('tags', tags);
        }

        const { data, error: fetchError } = await query;

        if (fetchError) throw fetchError;

        const transformedPosts = data.map((post): BlogPost => ({
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          image: post.image_url,
          author: {
            name: post.author.name,
            avatar: post.author.avatar
          },
          category: post.category,
          tags: post.tags,
          publishedAt: post.published_at,
          readTime: Math.ceil(post.content.split(' ').length / 200)
        }));

        setPosts(transformedPosts);
        cache.set(cacheKey, transformedPosts, 5); // Cache for 5 minutes

      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load blog posts');
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, [category, tags]);

  return { posts, loading, error };
}