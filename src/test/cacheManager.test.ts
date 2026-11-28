import { describe, it, expect, beforeEach } from 'vitest';
import { CacheManager } from '../services/cacheManager';
import { FALLBACK_USER_PROFILE, FALLBACK_REPOSITORIES } from '../config/fallbackData';

describe('CacheManager', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should return null when cache is empty', () => {
    const result = CacheManager.get('nonexistent');
    expect(result).toBeNull();
  });

  it('should save and retrieve profile and repos within TTL', () => {
    CacheManager.set('testuser', FALLBACK_USER_PROFILE, FALLBACK_REPOSITORIES);
    const cached = CacheManager.get('testuser', 15);

    expect(cached).not.toBeNull();
    expect(cached?.username).toBe('testuser');
    expect(cached?.profile.login).toBe(FALLBACK_USER_PROFILE.login);
    expect(cached?.repos.length).toBe(FALLBACK_REPOSITORIES.length);
  });

  it('should invalidate cache when TTL has expired', () => {
    // Manually write an expired payload
    const expiredPayload = {
      timestamp: Date.now() - 20 * 60 * 1000, // 20 mins ago
      username: 'expireduser',
      profile: FALLBACK_USER_PROFILE,
      repos: FALLBACK_REPOSITORIES
    };
    localStorage.setItem('portfolio_gh_cache_expireduser', JSON.stringify(expiredPayload));

    // Request with 15 mins TTL
    const cached = CacheManager.get('expireduser', 15);
    expect(cached).toBeNull();
    // Verify item was removed
    expect(localStorage.getItem('portfolio_gh_cache_expireduser')).toBeNull();
  });

  it('should clear specific user cache or all cache', () => {
    CacheManager.set('user1', FALLBACK_USER_PROFILE, []);
    CacheManager.set('user2', FALLBACK_USER_PROFILE, []);

    CacheManager.clear('user1');
    expect(CacheManager.get('user1')).toBeNull();
    expect(CacheManager.get('user2')).not.toBeNull();

    CacheManager.clear();
    expect(CacheManager.get('user2')).toBeNull();
  });

  it('should return null gracefully when localStorage contains corrupted JSON', () => {
    localStorage.setItem('portfolio_gh_cache_corrupted', '{not-valid-json');

    const cached = CacheManager.get('corrupted', 15);
    expect(cached).toBeNull();
  });
});
