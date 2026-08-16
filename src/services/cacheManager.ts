import { GitHubCachePayload, GitHubUserProfile, GitHubRepo } from '../types/github';

const CACHE_KEY_PREFIX = 'portfolio_gh_cache_';

export const CacheManager = {
  get(username: string, ttlMinutes: number = 15): GitHubCachePayload | null {
    try {
      const key = `${CACHE_KEY_PREFIX}${username.toLowerCase()}`;
      const raw = localStorage.getItem(key);
      if (!raw) return null;

      const data: GitHubCachePayload = JSON.parse(raw);
      const ageMs = Date.now() - data.timestamp;
      const maxAgeMs = ttlMinutes * 60 * 1000;

      if (ageMs > maxAgeMs) {
        // Cache expired
        localStorage.removeItem(key);
        return null;
      }

      return data;
    } catch (e) {
      console.warn('Failed to read from localStorage cache:', e);
      return null;
    }
  },

  set(username: string, profile: GitHubUserProfile, repos: GitHubRepo[]): void {
    try {
      const key = `${CACHE_KEY_PREFIX}${username.toLowerCase()}`;
      const payload: GitHubCachePayload = {
        timestamp: Date.now(),
        username: username.toLowerCase(),
        profile,
        repos
      };
      localStorage.setItem(key, JSON.stringify(payload));
    } catch (e) {
      console.warn('Failed to write to localStorage cache:', e);
    }
  },

  clear(username?: string): void {
    try {
      if (username) {
        localStorage.removeItem(`${CACHE_KEY_PREFIX}${username.toLowerCase()}`);
      } else {
        Object.keys(localStorage)
          .filter((k) => k.startsWith(CACHE_KEY_PREFIX))
          .forEach((k) => localStorage.removeItem(k));
      }
    } catch (e) {
      console.warn('Failed to clear cache:', e);
    }
  }
};
