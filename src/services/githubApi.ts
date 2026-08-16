import { GitHubUserProfile, GitHubRepo, LanguageStat } from '../types/github';
import { CacheManager } from './cacheManager';
import { FALLBACK_USER_PROFILE, FALLBACK_REPOSITORIES } from '../config/fallbackData';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

// Language Color Mapping
const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f7df1e',
  Python: '#3572A5',
  Rust: '#dea584',
  Go: '#00ADD8',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  PHP: '#4F5D95',
  Ruby: '#701516',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  Dart: '#00B4AB',
  Kotlin: '#A97BFF',
  Swift: '#F05138'
};

export const GitHubApi = {
  async fetchPortfolioData(
    username: string,
    forceRefresh: boolean = false
  ): Promise<{
    profile: GitHubUserProfile;
    repos: GitHubRepo[];
    languages: LanguageStat[];
    totalStars: number;
    totalForks: number;
    isFallback: boolean;
    lastSynced: Date;
  }> {
    const cleanUsername = username.trim() || PORTFOLIO_CONFIG.defaultUsername;

    // 1. Check Cache if not forcing refresh
    if (!forceRefresh) {
      const cached = CacheManager.get(cleanUsername, PORTFOLIO_CONFIG.cacheTTLMinutes);
      if (cached) {
        const stats = computeStats(cached.repos);
        return {
          profile: cached.profile,
          repos: cached.repos,
          languages: stats.languages,
          totalStars: stats.totalStars,
          totalForks: stats.totalForks,
          isFallback: false,
          lastSynced: new Date(cached.timestamp)
        };
      }
    }

    try {
      // 2. Fetch User Profile & Repos in parallel
      const [profileRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(cleanUsername)}`, {
          headers: { Accept: 'application/vnd.github.v3+json' }
        }),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(cleanUsername)}/repos?per_page=100&sort=pushed&direction=desc`,
          {
            headers: { Accept: 'application/vnd.github.v3+json' }
          }
        )
      ]);

      // Handle Rate Limiting (403) or User Not Found (404)
      if (profileRes.status === 403 || reposRes.status === 403) {
        console.warn('GitHub API Rate Limit reached. Using fallback showcase dataset.');
        const stats = computeStats(FALLBACK_REPOSITORIES);
        return {
          profile: FALLBACK_USER_PROFILE,
          repos: FALLBACK_REPOSITORIES,
          languages: stats.languages,
          totalStars: stats.totalStars,
          totalForks: stats.totalForks,
          isFallback: true,
          lastSynced: new Date()
        };
      }

      if (!profileRes.ok || !reposRes.ok) {
        throw new Error(`GitHub API error: ${profileRes.statusText || reposRes.statusText}`);
      }

      const profile: GitHubUserProfile = await profileRes.json();
      const rawRepos: GitHubRepo[] = await reposRes.json();

      // Filter out forks if desired, or keep non-empty repositories sorted by pushed_at
      const activeRepos = rawRepos
        .filter((repo) => !repo.disabled)
        .sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime());

      // 3. Save to Local Cache
      CacheManager.set(cleanUsername, profile, activeRepos);

      const stats = computeStats(activeRepos);

      return {
        profile,
        repos: activeRepos,
        languages: stats.languages,
        totalStars: stats.totalStars,
        totalForks: stats.totalForks,
        isFallback: false,
        lastSynced: new Date()
      };
    } catch (error) {
      console.warn('Network error or API failure, falling back to showcase dataset:', error);
      const stats = computeStats(FALLBACK_REPOSITORIES);
      return {
        profile: FALLBACK_USER_PROFILE,
        repos: FALLBACK_REPOSITORIES,
        languages: stats.languages,
        totalStars: stats.totalStars,
        totalForks: stats.totalForks,
        isFallback: true,
        lastSynced: new Date()
      };
    }
  }
};

function computeStats(repos: GitHubRepo[]): {
  totalStars: number;
  totalForks: number;
  languages: LanguageStat[];
} {
  let totalStars = 0;
  let totalForks = 0;
  const langCounts: Record<string, number> = {};

  repos.forEach((repo) => {
    totalStars += repo.stargazers_count || 0;
    totalForks += repo.forks_count || 0;

    if (repo.language) {
      langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
    }
  });

  const totalLangInstances = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;

  const languages: LanguageStat[] = Object.entries(langCounts)
    .map(([language, count]) => ({
      language,
      count,
      percentage: Math.round((count / totalLangInstances) * 100),
      color: LANGUAGE_COLORS[language] || '#94a3b8'
    }))
    .sort((a, b) => b.count - a.count);

  return { totalStars, totalForks, languages };
}
