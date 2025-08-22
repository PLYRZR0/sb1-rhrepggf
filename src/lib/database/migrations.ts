import { db } from './storage';
import { collections } from './collections';
import { DatabaseError, DB_ERRORS } from './errors';
import { hashPassword } from '../security/password';

// Initial data for collections
const initialData = {
  cars: [],
  chat_rooms: [],
  chat_messages: [],
  favorites: [],
  notifications: [],
  profiles: [],
  mfa_settings: [],
  privacy_settings: [],
  security_logs: [],
  data_processing_logs: [],
  audit_logs: []
};

// Initialize database with collections
export function initializeDatabase() {
  try {
    // Initialize all collections with initial data
    Object.entries(initialData).forEach(([name, data]) => {
      const existing = db.getCollection(name);
      if (existing.length === 0) {
        db.setCollection(name, data);
      }
    });

  } catch (err) {
    throw new DatabaseError(
      'Failed to initialize database',
      DB_ERRORS.INITIALIZATION,
      err
    );
  }
}