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
    expect(result.profile.login).toBe(FALLBACK_USER_PROFILE.login);
    expect(result.repos.length).toBe(FALLBACK_REPOSITORIES.length);
    expect(result.totalStars).toBeGreaterThanOrEqual(0);
    expect(result.totalForks).toBeGreaterThanOrEqual(0);
  });

  it('should return live data on 200 OK and calculate statistics accurately', async () => {
    const mockProfile = { ...FALLBACK_USER_PROFILE, login: 'realuser', public_repos: 2 };
    const mockRepos = [
      {
        ...FALLBACK_REPOSITORIES[0],
        name: 'live-repo-1',
        stargazers_count: 50,
        forks_count: 10,
        language: 'TypeScript'
      },
      {
        ...FALLBACK_REPOSITORIES[1],
        name: 'live-repo-2',
        stargazers_count: 30,
        forks_count: 5,
        language: 'Python'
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
    expect(result.profile.login).toBe('realuser');
    expect(result.repos.length).toBe(2);
    expect(result.totalStars).toBe(80);
    expect(result.totalForks).toBe(15);
    expect(result.languages).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ language: 'TypeScript', count: 1, percentage: 50 }),
        expect.objectContaining({ language: 'Python', count: 1, percentage: 50 })
      ])
    );
  });
});
