import { LRUCache } from 'lru-cache';

const options = {
  max: 5000, // store up to 5000 items
  ttl: 1000 * 60 * 15, // 15 minutes TTL
};

const cache = new LRUCache(options);

export const CacheService = {
  get: <T>(key: string): T | undefined => {
    return cache.get(key) as T;
  },
  set: (key: string, value: any, ttl?: number) => {
    cache.set(key, value, { ttl: ttl || options.ttl });
  },
  del: (key: string) => {
    cache.delete(key);
  },
  clear: () => {
    cache.clear();
  }
};
