import { GitHubUserProfile, GitHubRepo, LanguageStat } from '../types/github';
import { CacheManager } from './cacheManager';
import {
  computeRepoStats,
  curateLiveRepos,
  getSafeHttpUrl,
  getSafeUrlForHosts
} from './repoFilters';
import { FALLBACK_USER_PROFILE, FALLBACK_REPOSITORIES } from '../config/fallbackData';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export interface FetchPortfolioResult {
  profile: GitHubUserProfile;
  repos: GitHubRepo[];
  languages: LanguageStat[];
  totalStars: number;
  totalForks: number;
  isFallback: boolean;
  fallbackReason?: string | null;
  lastSynced: Date;
}

function isAbortError(error: unknown): boolean {
  return (error instanceof DOMException || error instanceof Error) && error.name === 'AbortError';
}

function buildFallbackResult(fallbackReason: string): FetchPortfolioResult {
  const curatedRepos = curateLiveRepos(FALLBACK_REPOSITORIES);
  const stats = computeRepoStats(curatedRepos);
  return {
    profile: FALLBACK_USER_PROFILE,
    repos: curatedRepos,
    languages: stats.languages,
    totalStars: stats.totalStars,
    totalForks: stats.totalForks,
    isFallback: true,
    fallbackReason,
    lastSynced: new Date()
  };
}

export const GitHubApi = {
  async fetchPortfolioData(
    username: string,
    forceRefresh: boolean = false,
    signal?: AbortSignal
  ): Promise<FetchPortfolioResult> {
    const cleanUsername = username.trim() || PORTFOLIO_CONFIG.defaultUsername;

    // 1. Check Cache if not forcing refresh
    if (!forceRefresh) {
      const cached = CacheManager.get(cleanUsername, PORTFOLIO_CONFIG.cacheTTLMinutes);
      if (cached) {
        const curatedCachedRepos = curateLiveRepos(cached.repos);
        const stats = computeRepoStats(curatedCachedRepos);
        return {
          profile: cached.profile,
          repos: curatedCachedRepos,
          languages: stats.languages,
          totalStars: stats.totalStars,
          totalForks: stats.totalForks,
          isFallback: false,
          fallbackReason: null,
          lastSynced: new Date(cached.timestamp)
        };
      }
    }

    try {
      const requestInit: RequestInit = {
        headers: { Accept: 'application/vnd.github.v3+json' },
        signal
      };

      // 2. Fetch User Profile & Repos in parallel
      const [profileRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(cleanUsername)}`, requestInit),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(cleanUsername)}/repos?per_page=100&sort=pushed&direction=desc`,
          requestInit
        )
      ]);

      // Handle Rate Limiting (403 / 429)
      if (
        profileRes.status === 403 ||
        profileRes.status === 429 ||
        reposRes.status === 403 ||
        reposRes.status === 429
      ) {
        console.warn('GitHub API rate limit reached. Using fallback showcase dataset.');
        return buildFallbackResult('Limite de requêtes GitHub atteinte : aperçu local affiché.');
      }

      if (!profileRes.ok || !reposRes.ok) {
        console.warn(
          `GitHub API returned non-ok status (${profileRes.status}/${reposRes.status}). Using fallback showcase dataset.`
        );
        return buildFallbackResult('API GitHub indisponible : aperçu local affiché.');
      }

      const profileJson: unknown = await profileRes.json();
      const reposJson: unknown = await reposRes.json();

      if (
        !isPlainRecord(profileJson) ||
        typeof profileJson.login !== 'string' ||
        !Array.isArray(reposJson)
      ) {
        console.warn('GitHub API returned unexpected payload structure. Using fallback showcase dataset.');
        return buildFallbackResult('API GitHub indisponible : aperçu local affiché.');
      }

      const rawProfile = profileJson as unknown as GitHubUserProfile;
      const sanitizedProfile: GitHubUserProfile = {
        ...rawProfile,
        avatar_url:
          getSafeUrlForHosts(
            typeof profileJson.avatar_url === 'string' ? profileJson.avatar_url : null,
            ['avatars.githubusercontent.com']
          ) || FALLBACK_USER_PROFILE.avatar_url,
        html_url:
          getSafeUrlForHosts(
            typeof profileJson.html_url === 'string' ? profileJson.html_url : null,
            ['github.com']
          ) || PORTFOLIO_CONFIG.socialLinks.github
      };

      // Keep non-disabled repositories with sanitized URLs, then curate live projects
      const activeRepos = reposJson
        .filter((repo): repo is GitHubRepo => isPlainRecord(repo) && !repo.disabled)
        .map((repo) => ({
          ...repo,
          html_url:
            getSafeUrlForHosts(
              typeof repo.html_url === 'string' ? repo.html_url : null,
              ['github.com']
            ) || PORTFOLIO_CONFIG.socialLinks.github,
          homepage: getSafeHttpUrl(typeof repo.homepage === 'string' ? repo.homepage : null)
        }));

      const curatedRepos = curateLiveRepos(activeRepos);

      // 3. Save curated live repos to Local Cache
      CacheManager.set(cleanUsername, sanitizedProfile, curatedRepos);

      const stats = computeRepoStats(curatedRepos);

      return {
        profile: sanitizedProfile,
        repos: curatedRepos,
        languages: stats.languages,
        totalStars: stats.totalStars,
        totalForks: stats.totalForks,
        isFallback: false,
        fallbackReason: null,
        lastSynced: new Date()
      };
    } catch (error) {
      if (isAbortError(error)) {
        throw error;
      }
      console.warn('Network error or API failure, falling back to showcase dataset:', error);
      return buildFallbackResult('API GitHub indisponible : aperçu local affiché.');
    }
  }
};
