import { describe, it, expect } from 'vitest';
import { FALLBACK_REPOSITORIES } from '../config/fallbackData';

describe('Portfolio Search & Filtering Logic', () => {
  it('should filter repositories by search keyword matching name, description or topics', () => {
    const repos = FALLBACK_REPOSITORIES;

    // Search by topic
    const budgetRepos = repos.filter((r) => {
      const q = 'budget-tracker';
      return (
        r.name.toLowerCase().includes(q) ||
        (r.description && r.description.toLowerCase().includes(q)) ||
        (r.topics && r.topics.some((t) => t.toLowerCase().includes(q)))
      );
    });

    expect(budgetRepos.length).toBe(1);
    expect(budgetRepos[0].name).toBe('NekaWari');

    // Search by title substring
    const immoRepos = repos.filter((r) => {
      const q = 'immo';
      return (
        r.name.toLowerCase().includes(q) ||
        (r.description && r.description.toLowerCase().includes(q))
      );
    });

    expect(immoRepos.length).toBe(1);
    expect(immoRepos[0].name).toBe('ImmoMali');
  });

  it('should filter repositories by specific programming language', () => {
    const repos = FALLBACK_REPOSITORIES;
    const tsRepos = repos.filter((r) => r.language?.toLowerCase() === 'typescript');
    expect(tsRepos.length).toBe(7);

    const htmlRepos = repos.filter((r) => r.language?.toLowerCase() === 'html');
    expect(htmlRepos.length).toBe(1);
    expect(htmlRepos[0].name).toBe('Ackermann');
  });

  it('should sort repositories properly by stars, forks, and alphabetic order', () => {
    const repos = [...FALLBACK_REPOSITORIES];

    // Sort by stars descending
    const byStars = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count);
    expect(byStars[0].stargazers_count).toBeGreaterThanOrEqual(byStars[1].stargazers_count);
    expect(byStars[0].name).toBe('Ackermann'); // 1 star

    // Sort by name
    const byName = [...repos].sort((a, b) => a.name.localeCompare(b.name));
    expect(byName[0].name).toBe('Ackermann');
  });
});
