import { hashPassword } from '../security/password';
import { DatabaseError, DB_ERRORS } from './errors';

// Type-safe storage wrapper
class LocalStorage {
  private initialized = false;
  private collections: Map<string, any[]>;
  private readonly STORAGE_KEY = 'elitelease_data';
  private readonly VERSION = '1.0';
  private initializationPromise: Promise<void> | null = null;

  constructor() {
    this.collections = new Map();
    this.initialized = false;
    this.initializationPromise = this.loadFromLocalStorage();
  }

  isInitialized(): boolean {
    return this.initialized;
  }

  private async loadFromLocalStorage(): Promise<void> {
    try {
      const storedData = localStorage.getItem(this.STORAGE_KEY);
      const data = storedData ? JSON.parse(storedData) : null;
      
      // Check if data exists and version matches
      if (data && data.version === this.VERSION) {
        Object.entries(data).forEach(([key, value]) => {
          this.collections.set(key, value as any[]);
        });
        this.initialized = true;
      } else {
        // Initialize with default data if version mismatch or no data
        this.initializeDefaultData();
        this.initialized = true;
        this.saveToLocalStorage();
      }
    } catch (err) {
      console.error('Failed to load data from localStorage:', err);
      this.initializeDefaultData();
      this.initialized = true;
      this.saveToLocalStorage();
    }
  }

  private initializeDefaultData() {
    const users = this.getInitialUsers();
    this.setCollection('users', users);
    
    // Initialize security-related collections
    this.setCollection('mfa_settings', []);
    this.setCollection('privacy_settings', []);
    this.setCollection('security_logs', []);
    this.setCollection('auth_sessions', []);
    this.setCollection('data_processing_logs', []);
    this.setCollection('cars', []);
    this.setCollection('chat_messages', []);
    this.setCollection('favorites', []);
    this.setCollection('notifications', []);
  }

  private saveToLocalStorage() {
    try {
      const data: Record<string, any[]> = {};
      data.version = this.VERSION;
      this.collections.forEach((value, key) => {
        data[key] = value;
      });
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.error('Failed to save data to localStorage:', err);
    }
  }

  getCollection<T>(name: string): T[] {
    return this.collections.get(name) || [];
  }

  private setCollection<T>(name: string, data: T[]): void {
    this.collections.set(name, data);
    this.saveToLocalStorage();
  }

  find<T>(collection: string, query: Partial<T> | ((item: T) => boolean)): T[] {
    const items = this.getCollection<T>(collection) || [];
    if (typeof query === 'function') {
      return items.filter(query);
    }
    return items.filter(item => 
      Object.entries(query).every(([key, value]) => 
        typeof value === 'string' 
          ? (item as any)[key]?.toLowerCase() === value.toLowerCase()
          : (item as any)[key] === value
      )
    );
  }

  findOne<T>(collection: string, query: Partial<T> | ((item: T) => boolean)): T | null {
    const items = this.getCollection<T>(collection) || [];
    if (typeof query === 'function') {
      return items.find(query) || null;
    }
    return items.find(item => 
      Object.entries(query).every(([key, value]) => 
        typeof value === 'string'
          ? (item as any)[key]?.toLowerCase() === value.toLowerCase()
          : (item as any)[key] === value
    )) || null;
  }

  insert<T extends { id?: string }>(collection: string, data: T): T {
    if (!data) {
      throw new DatabaseError('Invalid data', DB_ERRORS.VALIDATION);
    }

    const items = this.getCollection<T>(collection);
    const newItem = {
      ...data,
      id: data.id || crypto.randomUUID()
    };
    items.push(newItem);
    this.setCollection(collection, items);
    return newItem;
  }

  update<T extends { id: string }>(collection: string, id: string, data: Partial<T>): T | null {
    if (!id || !data) {
      throw new DatabaseError('Invalid data', DB_ERRORS.VALIDATION);
    }

    const items = this.getCollection<T>(collection);
    const index = items.findIndex(item => item.id === id);
    if (index === -1) return null;

    const updatedItem = { ...items[index], ...data };
    items[index] = updatedItem;
    this.setCollection(collection, items);
    return updatedItem;
  }

  delete(collection: string, id: string): boolean {
    if (!id) {
      throw new DatabaseError('Invalid id', DB_ERRORS.VALIDATION);
    }

    const items = this.getCollection(collection);
    const filtered = items.filter(item => item.id !== id);
    if (filtered.length === items.length) return false;
    this.setCollection(collection, filtered);
    return true;
  }

  clear(): void {
    this.collections.clear();
    localStorage.removeItem(this.STORAGE_KEY);
    this.initialized = false;
    this.loadFromLocalStorage();
  }

  private getInitialUsers() {
    return [
      {
        id: 'a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6',
        email: 'dennisclaasen@smartinfo.nl',
        username: 'Dennis Admin',
        password: hashPassword('Emma2022@'),
        role: 'admin',
        createdAt: new Date().toISOString()
      },
      {
        id: 'b2c3d4e5-f6g7-h8i9-j0k1-l2m3n4o5p6q7',
        email: 'dnns089@gmail.com',
        username: 'Dennis Backup',
        password: hashPassword('Noor2025@'),
        role: 'admin',
        createdAt: new Date().toISOString()
      },
      {
        id: 'c3d4e5f6-g7h8-i9j0-k1l2-m3n4o5p6q7r8',
        email: 'dnns0892@gmail.com',
        username: 'Dennis Test',
        password: hashPassword('Poppenkast2020@'),
        role: 'gebruiker',
        createdAt: new Date().toISOString()
      },
      {
        id: 'd4e5f6g7-h8i9-j0k1-l2m3-n4o5p6q7r8s9',
        email: 'gerardclaasen@hotmail.com',
        username: 'Gerard',
        password: hashPassword('02Junior1969@'),
        role: 'beheerder',
        createdAt: new Date().toISOString()
      },
      {
        id: 'e5f6g7h8-i9j0-k1l2-m3n4-o5p6q7r8s9t0',
        email: 'dennisclaasen@pagc.nl',
        username: 'DennisPAGC',
        password: hashPassword('Noor2025@'),
        role: 'admin',
        createdAt: new Date().toISOString()
      }
    ];
  }
}

export const db = new LocalStorage();

// Expose db globally for debugging
declare global {
  interface Window {
    appDb: LocalStorage;
  }
}

window.appDb = db;