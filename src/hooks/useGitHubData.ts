import { useState, useEffect, useMemo, useCallback } from 'react';
import { PortfolioDataState, GitHubRepo } from '../types/github';
import { GitHubApi } from '../services/githubApi';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

export function useGitHubData(initialUsername: string = PORTFOLIO_CONFIG.defaultUsername) {
  const [username, setUsername] = useState<string>(initialUsername);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'updated' | 'stars' | 'forks' | 'name'>('updated');

  const [state, setState] = useState<PortfolioDataState>({
    profile: null,
    repos: [],
    languages: [],
    totalStars: 0,
    totalForks: 0,
    isLoading: true,
    isError: false,
    errorMessage: null,
    isFallback: false,
    lastSynced: null
  });

  const loadData = useCallback(async (forceRefresh: boolean = false) => {
    setState((prev) => ({ ...prev, isLoading: true, isError: false }));
    try {
      const data = await GitHubApi.fetchPortfolioData(username, forceRefresh);
      setState({
        profile: data.profile,
        repos: data.repos,
        languages: data.languages,
        totalStars: data.totalStars,
        totalForks: data.totalForks,
        isLoading: false,
        isError: false,
        errorMessage: null,
        isFallback: data.isFallback,
        lastSynced: data.lastSynced
      });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Impossible de récupérer les dépôts GitHub';
      setState((prev) => ({
        ...prev,
        isLoading: false,
        isError: true,
        errorMessage: errorMsg
      }));
    }
  }, [username]);

  useEffect(() => {
    loadData(false);
  }, [loadData]);

  // Filtered and Sorted Repositories
  const filteredRepos = useMemo(() => {
    return state.repos
      .filter((repo: GitHubRepo) => {
        // Search Filter (Name, Description, Topics)
        const query = searchQuery.toLowerCase().trim();
        const matchesQuery =
          !query ||
          repo.name.toLowerCase().includes(query) ||
          (repo.description && repo.description.toLowerCase().includes(query)) ||
          (repo.topics && repo.topics.some((t) => t.toLowerCase().includes(query)));

        // Language Filter
        const matchesLanguage =
          selectedLanguage === 'all' ||
          (repo.language && repo.language.toLowerCase() === selectedLanguage.toLowerCase());

        return matchesQuery && matchesLanguage;
      })
      .sort((a, b) => {
        if (sortBy === 'stars') return (b.stargazers_count || 0) - (a.stargazers_count || 0);
        if (sortBy === 'forks') return (b.forks_count || 0) - (a.forks_count || 0);
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        // Default: pushed_at (recently updated)
        return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
      });
  }, [state.repos, searchQuery, selectedLanguage, sortBy]);

  return {
    ...state,
    username,
    setUsername,
    searchQuery,
    setSearchQuery,
    selectedLanguage,
    setSelectedLanguage,
    sortBy,
    setSortBy,
    filteredRepos,
    refetch: () => loadData(true)
  };
}
