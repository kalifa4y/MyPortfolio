import { describe, it, expect } from 'vitest';
import { FALLBACK_REPOSITORIES } from '../config/fallbackData';
import {
  computeRepoStats,
  curateLiveRepos,
  filterAndSortRepos,
  getRepoDisplayName,
  getSafeHttpUrl
} from '../services/repoFilters';
import { getLanguageColor, LANGUAGE_COLORS } from '../services/languageColors';
import { GitHubRepo } from '../types/github';

const makeRepo = (overrides: Partial<GitHubRepo> = {}): GitHubRepo => ({
  ...FALLBACK_REPOSITORIES[0],
  id: 1,
  name: 'sample-repo',
  full_name: 'kalifa4y/sample-repo',
  description: 'Sample description',
  language: 'TypeScript',
  stargazers_count: 0,
  forks_count: 0,
  topics: [],
  pushed_at: '2026-01-01T00:00:00Z',
  updated_at: '2026-01-01T00:00:00Z',
  homepage: null,
  ...overrides
});

describe('filterAndSortRepos', () => {
  const sampleRepos: GitHubRepo[] = [
    makeRepo({
      id: 1,
      name: 'NekaWari',
      description: 'Suivi budgetaire familial',
      language: 'TypeScript',
      stargazers_count: 5,
      forks_count: 1,
      topics: ['budget-tracker', 'finance'],
      pushed_at: '2026-08-11T21:47:13Z'
    }),
    makeRepo({
      id: 2,
      name: 'ImmoMali',
      description: 'Gestion agence immobiliere au Mali',
      language: 'TypeScript',
      stargazers_count: 12,
      forks_count: 4,
      topics: ['real-estate'],
      pushed_at: '2026-06-27T09:03:30Z'
    }),
    makeRepo({
      id: 3,
      name: 'Ackermann',
      description: 'Gestion cabinet avocats',
      language: 'Python',
      stargazers_count: 20,
      forks_count: 2,
      topics: ['django', 'legal-tech'],
      pushed_at: '2026-09-01T10:00:00Z'
    })
  ];

  it('filters by search query matching name, description, or topics', () => {
    const byName = filterAndSortRepos(sampleRepos, {
      searchQuery: 'immo',
      selectedLanguage: 'all',
      sortBy: 'updated'
    });
    expect(byName.map((r) => r.name)).toEqual(['ImmoMali']);

    const byDescription = filterAndSortRepos(sampleRepos, {
      searchQuery: 'avocats',
      selectedLanguage: 'all',
      sortBy: 'updated'
    });
    expect(byDescription.map((r) => r.name)).toEqual(['Ackermann']);

    const byTopic = filterAndSortRepos(sampleRepos, {
      searchQuery: 'budget-tracker',
      selectedLanguage: 'all',
      sortBy: 'updated'
    });
    expect(byTopic.map((r) => r.name)).toEqual(['NekaWari']);
  });

  it('filters by selected language case-insensitively and handles "all"', () => {
    const tsRepos = filterAndSortRepos(sampleRepos, {
      searchQuery: '',
      selectedLanguage: 'typescript',
      sortBy: 'updated'
    });
    expect(tsRepos.map((r) => r.name)).toEqual(['NekaWari', 'ImmoMali']);

    const pythonRepos = filterAndSortRepos(sampleRepos, {
      searchQuery: '',
      selectedLanguage: 'Python',
      sortBy: 'updated'
    });
    expect(pythonRepos.map((r) => r.name)).toEqual(['Ackermann']);

    const allRepos = filterAndSortRepos(sampleRepos, {
      searchQuery: '',
      selectedLanguage: 'all',
      sortBy: 'updated'
    });
    expect(allRepos).toHaveLength(3);
  });

  it('sorts by updated, stars, forks, and name', () => {
    const byUpdated = filterAndSortRepos(sampleRepos, {
      searchQuery: '',
      selectedLanguage: 'all',
      sortBy: 'updated'
    });
    expect(byUpdated.map((r) => r.name)).toEqual(['Ackermann', 'NekaWari', 'ImmoMali']);

    const byStars = filterAndSortRepos(sampleRepos, {
      searchQuery: '',
      selectedLanguage: 'all',
      sortBy: 'stars'
    });
    expect(byStars.map((r) => r.name)).toEqual(['Ackermann', 'ImmoMali', 'NekaWari']);

    const byForks = filterAndSortRepos(sampleRepos, {
      searchQuery: '',
      selectedLanguage: 'all',
      sortBy: 'forks'
    });
    expect(byForks.map((r) => r.name)).toEqual(['ImmoMali', 'Ackermann', 'NekaWari']);

    const byName = filterAndSortRepos(sampleRepos, {
      searchQuery: '',
      selectedLanguage: 'all',
      sortBy: 'name'
    });
    expect(byName.map((r) => r.name)).toEqual(['Ackermann', 'ImmoMali', 'NekaWari']);
  });
});

describe('computeRepoStats', () => {
  it('computes totalStars, totalForks, language counts, percentages, and colors', () => {
    const repos: GitHubRepo[] = [
      makeRepo({ id: 1, stargazers_count: 10, forks_count: 3, language: 'TypeScript' }),
      makeRepo({ id: 2, stargazers_count: 5, forks_count: 2, language: 'TypeScript' }),
      makeRepo({ id: 3, stargazers_count: 8, forks_count: 1, language: 'Python' }),
      makeRepo({ id: 4, stargazers_count: 2, forks_count: 0, language: null })
    ];

    const stats = computeRepoStats(repos);

    expect(stats.totalStars).toBe(25);
    expect(stats.totalForks).toBe(6);
    expect(stats.languages).toEqual([
      {
        language: 'TypeScript',
        count: 2,
        percentage: 67,
        color: LANGUAGE_COLORS.TypeScript
      },
      {
        language: 'Python',
        count: 1,
        percentage: 33,
        color: LANGUAGE_COLORS.Python
      }
    ]);
  });
});

describe('getSafeHttpUrl', () => {
  it('rejects null, empty, dangerous schemes, and single-label hostnames', () => {
    expect(getSafeHttpUrl(null)).toBeNull();
    expect(getSafeHttpUrl(undefined)).toBeNull();
    expect(getSafeHttpUrl('')).toBeNull();
    expect(getSafeHttpUrl('   ')).toBeNull();
    expect(getSafeHttpUrl('javascript:alert(1)')).toBeNull();
    expect(getSafeHttpUrl('data:text/html,<script>alert(1)</script>')).toBeNull();
    expect(getSafeHttpUrl('localhost')).toBeNull();
  });

  it('normalizes bare domains to https and preserves valid https URLs', () => {
    expect(getSafeHttpUrl('example.com/demo')).toBe('https://example.com/demo');
    expect(getSafeHttpUrl('https://kalifa4y.github.io/app')).toBe(
      'https://kalifa4y.github.io/app'
    );
  });
});

describe('getLanguageColor', () => {
  it('returns configured color for known languages and slate fallback for unknown or null', () => {
    expect(getLanguageColor('TypeScript')).toBe('#3178c6');
    expect(getLanguageColor('Python')).toBe('#3572A5');
    expect(getLanguageColor('UnknownLang')).toBe('#94a3b8');
    expect(getLanguageColor(null)).toBe('#94a3b8');
    expect(getLanguageColor(undefined)).toBe('#94a3b8');
  });
});

describe('curateLiveRepos & getRepoDisplayName', () => {
  it('renames projet-zou to Kansaye Froid Services and preserves other names', () => {
    expect(getRepoDisplayName('projet-zou')).toBe('Kansaye Froid Services');
    expect(getRepoDisplayName('PROJET-ZOU')).toBe('Kansaye Froid Services');
    expect(getRepoDisplayName('OshunWebStudio')).toBe('OshunWebStudio');
  });

  it('excludes hidden repos and repos without live homepage, and includes Learn Symfony', () => {
    const rawRepos: GitHubRepo[] = [
      makeRepo({ id: 1, name: 'NekaWari', homepage: 'https://nekawari.netlify.app', pushed_at: '2026-08-11T00:00:00Z' }),
      makeRepo({ id: 2, name: 'quickmail', homepage: 'https://quickmail.example.com' }),
      makeRepo({ id: 3, name: 'My-chatter-bot', homepage: 'https://bot.example.com' }),
      makeRepo({ id: 4, name: 'ImmoMali', homepage: 'https://immomali.netlify.app' }),
      makeRepo({ id: 5, name: 'Zap2', homepage: 'https://zap2.onrender.com' }),
      makeRepo({ id: 6, name: 'MyPortfolio', homepage: 'https://kalifadev.netlify.app' }),
      makeRepo({ id: 7, name: 'Ackermann', homepage: 'https://ackermann.example.com' }),
      makeRepo({ id: 8, name: 'jami-beaute-malienne', homepage: 'https://jamibeauty.netlify.app' }),
      makeRepo({ id: 9, name: 'mali-exam-access', homepage: 'examaccessml.netlify.app' }),
      makeRepo({ id: 10, name: 'notaapp', homepage: 'notapp1.netlify.app' }),
      makeRepo({ id: 11, name: 'NoLiveDemo', homepage: null }),
      makeRepo({ id: 12, name: 'projet-zou', homepage: 'kansayefroids.netlify.app', pushed_at: '2026-06-01T00:00:00Z' })
    ];

    const curated = curateLiveRepos(rawRepos);
    const names = curated.map((r) => r.name);

    expect(names).toEqual(['NekaWari', 'projet-zou', 'Learn Symfony']);
  });
});
