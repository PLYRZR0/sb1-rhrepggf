type CacheItem<T> = {
  value: T;
  timestamp: number;
};

class Cache {
  private storage: Map<string, CacheItem<any>>;
  private readonly defaultTTL: number;

  constructor(ttlInMinutes: number = 5) {
    this.storage = new Map();
    this.defaultTTL = ttlInMinutes * 60 * 1000;
  }

  set<T>(key: string, value: T, ttlInMinutes?: number): void {
    const ttl = (ttlInMinutes ?? this.defaultTTL) * 60 * 1000;
    this.storage.set(key, {
      value,
      timestamp: Date.now() + ttl
    });
  }

  get<T>(key: string): T | null {
    const item = this.storage.get(key);
    
    if (!item) return null;
    
    if (Date.now() > item.timestamp) {
      this.storage.delete(key);
      return null;
    }
    
    return item.value as T;
  }

  has(key: string): boolean {
    return this.storage.has(key) && Date.now() <= (this.storage.get(key)?.timestamp ?? 0);
  }

  delete(key: string): void {
    this.storage.delete(key);
  }

  clear(): void {
    this.storage.clear();
  }
}

export const cache = new Cache();