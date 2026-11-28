import { GitHubCachePayload, GitHubUserProfile, GitHubRepo } from '../types/github';

const CACHE_KEY_PREFIX = 'portfolio_gh_cache_';
const MAX_CLOCK_SKEW_MS = 60_000;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null) {
    return false;
  }
  if (Object.prototype.hasOwnProperty.call(value, '__proto__')) {
    return false;
  }
  return true;
}

export function isValidCachePayload(value: unknown): value is GitHubCachePayload {
  if (!isPlainObject(value)) {
    return false;
  }

  const { timestamp, username, profile, repos } = value;

  if (
    typeof timestamp !== 'number' ||
    !Number.isFinite(timestamp) ||
    timestamp <= 0 ||
    timestamp > Date.now() + MAX_CLOCK_SKEW_MS
  ) {
    return false;
  }

  if (typeof username !== 'string' || username.trim().length === 0) {
    return false;
  }

  if (!isPlainObject(profile) || typeof profile.login !== 'string' || profile.login.length === 0) {
    return false;
  }

  if (!Array.isArray(repos)) {
    return false;
  }

  return repos.every(
    (item) =>
      isPlainObject(item) &&
      typeof item.id === 'number' &&
      typeof item.name === 'string' &&
      typeof item.html_url === 'string'
  );
}

export const CacheManager = {
  get(username: string, ttlMinutes: number = 15): GitHubCachePayload | null {
    const key = `${CACHE_KEY_PREFIX}${username.toLowerCase()}`;
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;

      const parsed: unknown = JSON.parse(raw);
      if (!isValidCachePayload(parsed)) {
        localStorage.removeItem(key);
        return null;
      }

      const ageMs = Date.now() - parsed.timestamp;
      const maxAgeMs = ttlMinutes * 60 * 1000;

      if (ageMs > maxAgeMs) {
        // Cache expired
        localStorage.removeItem(key);
        return null;
      }

      return parsed;
    } catch (e) {
      console.warn('Failed to read from localStorage cache:', e);
      try {
        localStorage.removeItem(key);
      } catch {
        // Ignore storage cleanup errors
      }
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
