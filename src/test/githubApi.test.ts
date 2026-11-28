import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GitHubApi } from '../services/githubApi';
import { FALLBACK_USER_PROFILE, FALLBACK_REPOSITORIES } from '../config/fallbackData';

describe('GitHubApi Service', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should return fallback data gracefully on HTTP 403 rate limit', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(() =>
      Promise.resolve({
        status: 403,
        ok: false,
        statusText: 'rate limit exceeded'
      } as Response)
    );

    const result = await GitHubApi.fetchPortfolioData('testuser', true);

    expect(result.isFallback).toBe(true);
    expect(result.fallbackReason).toBeTruthy();
    expect(result.profile.login).toBe(FALLBACK_USER_PROFILE.login);
    expect(result.repos.length).toBe(FALLBACK_REPOSITORIES.length);
    expect(result.totalStars).toBeGreaterThanOrEqual(0);
    expect(result.totalForks).toBeGreaterThanOrEqual(0);
  });

  it('should return fallback data gracefully with fallbackReason on HTTP 429 rate limit', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(() =>
      Promise.resolve({
        status: 429,
        ok: false,
        statusText: 'too many requests'
      } as Response)
    );

    const result = await GitHubApi.fetchPortfolioData('testuser', true);

    expect(result.isFallback).toBe(true);
    expect(result.fallbackReason).toContain('Limite');
    expect(result.repos.length).toBe(FALLBACK_REPOSITORIES.length);
  });

  it('should return fallback data gracefully with fallbackReason on network error', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));

    const result = await GitHubApi.fetchPortfolioData('testuser', true);

    expect(result.isFallback).toBe(true);
    expect(result.fallbackReason).toBeTruthy();
    expect(result.profile.login).toBe(FALLBACK_USER_PROFILE.login);
  });

  it('should rethrow AbortError instead of swallowing it into fallback', async () => {
    const abortError = new DOMException('The operation was aborted.', 'AbortError');
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(abortError);

    await expect(GitHubApi.fetchPortfolioData('testuser', true)).rejects.toMatchObject({
      name: 'AbortError'
    });
  });

  it('should return live data on 200 OK and calculate statistics accurately', async () => {
    const mockProfile = { ...FALLBACK_USER_PROFILE, login: 'realuser', public_repos: 2 };
    const mockRepos = [
      {
        ...FALLBACK_REPOSITORIES[0],
        id: 501,
        name: 'live-repo-1',
        homepage: 'https://live1.example.com',
        stargazers_count: 50,
        forks_count: 10,
        language: 'TypeScript',
        pushed_at: '2026-09-01T00:00:00Z'
      },
      {
        ...FALLBACK_REPOSITORIES[1],
        id: 502,
        name: 'live-repo-2',
        homepage: 'https://live2.example.com',
        stargazers_count: 30,
        forks_count: 5,
        language: 'Python',
        pushed_at: '2026-08-01T00:00:00Z'
      }
    ];

    vi.spyOn(globalThis, 'fetch').mockImplementation((url: RequestInfo | URL) => {
      const urlStr = url.toString();
      if (urlStr.includes('/repos')) {
        return Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve(mockRepos)
        } as Response);
      }
      return Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve(mockProfile)
      } as Response);
    });

    const result = await GitHubApi.fetchPortfolioData('realuser', true);

    expect(result.isFallback).toBe(false);
    expect(result.fallbackReason).toBeNull();
    expect(result.profile.login).toBe('realuser');
    expect(result.repos.map((r) => r.name)).toEqual(['live-repo-1', 'live-repo-2', 'Learn Symfony']);
    expect(result.totalStars).toBe(80);
    expect(result.totalForks).toBe(15);
    expect(result.languages).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ language: 'TypeScript', count: 1, percentage: 33 }),
        expect.objectContaining({ language: 'Python', count: 1, percentage: 33 }),
        expect.objectContaining({ language: 'PHP', count: 1, percentage: 33 })
      ])
    );
  });
});
