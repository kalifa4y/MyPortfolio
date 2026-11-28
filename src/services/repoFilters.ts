import { GitHubRepo, LanguageStat } from '../types/github';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { getLanguageColor } from './languageColors';

export type RepoSortBy = 'updated' | 'stars' | 'forks' | 'name';

export function getRepoDisplayName(rawName: string): string {
  const normalized = rawName.trim().toLowerCase();
  return PORTFOLIO_CONFIG.repoDisplayNames[normalized] || rawName;
}

function normalizeHomepageKey(url: string): string {
  return url.trim().replace(/\/+$/, '').toLowerCase();
}

export function curateLiveRepos(
  repos: GitHubRepo[],
  extraLiveRepos: GitHubRepo[] = PORTFOLIO_CONFIG.extraLiveProjects
): GitHubRepo[] {
  const hiddenSet = new Set(PORTFOLIO_CONFIG.hiddenRepos.map((name) => name.trim().toLowerCase()));
  const seenNames = new Set<string>();
  const seenHomepages = new Set<string>();
  const curated: GitHubRepo[] = [];

  for (const repo of repos) {
    if (!repo || repo.disabled) continue;

    const nameKey = repo.name.trim().toLowerCase();
    if (hiddenSet.has(nameKey)) continue;

    const safeHomepage = getSafeHttpUrl(repo.homepage);
    if (!safeHomepage) continue;

    const homepageKey = normalizeHomepageKey(safeHomepage);
    if (seenNames.has(nameKey) || seenHomepages.has(homepageKey)) continue;

    seenNames.add(nameKey);
    seenHomepages.add(homepageKey);
    curated.push({
      ...repo,
      homepage: safeHomepage
    });
  }

  for (const extra of extraLiveRepos) {
    if (!extra || extra.disabled) continue;

    const nameKey = extra.name.trim().toLowerCase();
    if (hiddenSet.has(nameKey)) continue;

    const safeHomepage = getSafeHttpUrl(extra.homepage);
    if (!safeHomepage) continue;

    const homepageKey = normalizeHomepageKey(safeHomepage);
    if (seenNames.has(nameKey) || seenHomepages.has(homepageKey)) continue;

    seenNames.add(nameKey);
    seenHomepages.add(homepageKey);
    curated.push({
      ...extra,
      homepage: safeHomepage
    });
  }

  return curated.sort(
    (a, b) => (new Date(b.pushed_at).getTime() || 0) - (new Date(a.pushed_at).getTime() || 0)
  );
}

export function computeRepoStats(repos: GitHubRepo[]): {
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
      color: getLanguageColor(language)
    }))
    .sort((a, b) => b.count - a.count);

  return { totalStars, totalForks, languages };
}

export function filterAndSortRepos(
  repos: GitHubRepo[],
  options: {
    searchQuery: string;
    selectedLanguage: string;
    sortBy: RepoSortBy;
  }
): GitHubRepo[] {
  const query = options.searchQuery.toLowerCase().trim();
  const normalizedLanguage = options.selectedLanguage.trim().toLowerCase();

  return repos
    .filter((repo) => {
      const displayName = getRepoDisplayName(repo.name).toLowerCase();
      const matchesQuery =
        !query ||
        repo.name.toLowerCase().includes(query) ||
        displayName.includes(query) ||
        (repo.description && repo.description.toLowerCase().includes(query)) ||
        (repo.topics && repo.topics.some((topic) => topic.toLowerCase().includes(query)));

      const matchesLanguage =
        !normalizedLanguage ||
        normalizedLanguage === 'all' ||
        (Boolean(repo.language) && repo.language!.toLowerCase() === normalizedLanguage);

      return matchesQuery && matchesLanguage;
    })
    .sort((a, b) => {
      if (options.sortBy === 'stars') {
        return (b.stargazers_count || 0) - (a.stargazers_count || 0);
      }
      if (options.sortBy === 'forks') {
        return (b.forks_count || 0) - (a.forks_count || 0);
      }
      if (options.sortBy === 'name') {
        return getRepoDisplayName(a.name).localeCompare(getRepoDisplayName(b.name));
      }
      return (new Date(b.pushed_at).getTime() || 0) - (new Date(a.pushed_at).getTime() || 0);
    });
}

export function getSafeHttpUrl(rawUrl: string | null | undefined): string | null {
  if (typeof rawUrl !== 'string') return null;
  if (/[\u0000-\u001F\u007F]/.test(rawUrl)) return null;

  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith('//')) return null;

  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) && !/^https?:/i.test(trimmed)) {
    return null;
  }

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const url = new URL(candidate);
    if ((url.protocol === 'http:' || url.protocol === 'https:') && url.hostname.includes('.')) {
      return url.href;
    }
    return null;
  } catch {
    return null;
  }
}

export function getSafeUrlForHosts(
  rawUrl: string | null | undefined,
  allowedHosts: readonly string[]
): string | null {
  const safeUrl = getSafeHttpUrl(rawUrl);
  if (!safeUrl) return null;

  try {
    const url = new URL(safeUrl);
    const hostname = url.hostname.toLowerCase();
    const isAllowedHost = allowedHosts.some((host) => host.toLowerCase() === hostname);
    if (url.protocol === 'https:' && isAllowedHost) {
      return url.href;
    }
    return null;
  } catch {
    return null;
  }
}
