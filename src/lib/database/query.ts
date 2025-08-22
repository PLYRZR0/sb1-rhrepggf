import { db } from './storage';
import { DatabaseError, DB_ERRORS } from './errors';
import type { QueryOptions } from './types';

export async function query<T>(
  collection: string,
  options: QueryOptions = {}
): Promise<T[]> {
  try {
    let results = db.getCollection<T>(collection);

    // Apply ordering
    if (options.orderBy) {
      const { field, direction } = options.orderBy;
      results.sort((a, b) => {
        const aVal = (a as any)[field];
        const bVal = (b as any)[field];
        return direction === 'asc' ? 
          aVal > bVal ? 1 : -1 :
          aVal < bVal ? 1 : -1;
      });
    }

    // Apply pagination
    if (options.offset !== undefined || options.limit !== undefined) {
      const start = options.offset || 0;
      const end = options.limit ? start + options.limit : undefined;
      results = results.slice(start, end);
    }

    return results;
  } catch (err) {
    throw new DatabaseError(
      'Failed to execute query',
      DB_ERRORS.NOT_FOUND,
      err
    );
  }
}