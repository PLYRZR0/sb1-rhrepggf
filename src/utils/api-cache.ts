import { cache } from './cache';
import { supabase } from '../lib/supabase';

export async function cachedQuery<T>(
  key: string,
  queryFn: () => Promise<{ data: T | null; error: any }>,
  ttlMinutes: number = 5
): Promise<{ data: T | null; error: any }> {
  // Check cache first
  const cachedData = cache.get<T>(key);
  if (cachedData) {
    return { data: cachedData, error: null };
  }

  // If not in cache, fetch fresh data
  const { data, error } = await queryFn();
  
  if (!error && data) {
    cache.set(key, data, ttlMinutes);
  }
  
  return { data, error };
}