type CacheItem<T> = {
  value: T;
  expires: number;
};

class Cache {
  private storage = new Map<string, CacheItem<any>>();

  set<T>(key: string, value: T, ttlSeconds: number): void {
    this.storage.set(key, {
      value,
      expires: Date.now() + ttlSeconds * 1000
    });
  }

  get<T>(key: string): T | null {
    const item = this.storage.get(key);
    if (!item) return null;

    if (Date.now() > item.expires) {
      this.storage.delete(key);
      return null;
    }

    return item.value as T;
  }

  delete(key: string): void {
    this.storage.delete(key);
  }

  clear(): void {
    this.storage.clear();
  }

  // Add memory management
  cleanup(): void {
    for (const [key, item] of this.storage.entries()) {
      if (Date.now() > item.expires) {
        this.storage.delete(key);
      }
    }
  }
}

// Create singleton instance
export const cache = new Cache();

// Run cleanup every minute
setInterval(() => cache.cleanup(), 60 * 1000);