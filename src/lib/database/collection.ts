import { db } from './storage';
import { DatabaseError, DB_ERRORS } from './errors';

export function createTypedCollection<T extends { id: string }>(name: string) {
  return {
    find: (query: Partial<T>) => {
      try {
        return db.find<T>(name, query);
      } catch (err) {
        throw new DatabaseError(
          'Failed to find items',
          DB_ERRORS.NOT_FOUND,
          err
        );
      }
    },

    findOne: (query: Partial<T>) => {
      try {
        return db.findOne<T>(name, query);
      } catch (err) {
        throw new DatabaseError(
          'Failed to find item',
          DB_ERRORS.NOT_FOUND,
          err
        );
      }
    },

    insert: (data: Omit<T, 'id'>) => {
      try {
        const result = db.insert<T>(name, data);
        if (!result) {
          throw new DatabaseError(
            'Failed to insert item',
            DB_ERRORS.VALIDATION
          );
        }
        return result;
      } catch (err) {
        throw new DatabaseError(
          'Failed to insert item',
          DB_ERRORS.VALIDATION,
          err
        );
      }
    },

    update: (id: string, data: Partial<T>) => {
      try {
        const updated = db.update<T>(name, id, data);
        if (!updated) {
          throw new DatabaseError(
            'Item not found',
            DB_ERRORS.NOT_FOUND
          );
        }
        return updated;
      } catch (err) {
        throw new DatabaseError(
          'Failed to update item',
          DB_ERRORS.VALIDATION,
          err
        );
      }
    },

    delete: (id: string) => {
      try {
        const deleted = db.delete(name, id);
        if (!deleted) {
          throw new DatabaseError(
            'Item not found',
            DB_ERRORS.NOT_FOUND
          );
        }
      } catch (err) {
        throw new DatabaseError(
          'Failed to delete item',
          DB_ERRORS.NOT_FOUND,
          err
        );
      }
    }
  };
}