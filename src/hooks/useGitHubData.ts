import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { PortfolioDataState } from '../types/github';
import { GitHubApi } from '../services/githubApi';
import { filterAndSortRepos, RepoSortBy } from '../services/repoFilters';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

interface UseGitHubDataState extends PortfolioDataState {
  fallbackReason: string | null;
}

export function useGitHubData() {
  const username = PORTFOLIO_CONFIG.defaultUsername;
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');
  const [sortBy, setSortBy] = useState<RepoSortBy>('updated');

  const [state, setState] = useState<UseGitHubDataState>({
    profile: null,
    repos: [],
    languages: [],
    totalStars: 0,
    totalForks: 0,
    isLoading: true,
    isError: false,
    errorMessage: null,
    isFallback: false,
    fallbackReason: null,
    lastSynced: null
  });

  const abortControllerRef = useRef<AbortController | null>(null);
  const requestIdRef = useRef(0);

  const loadData = useCallback(
    async (forceRefresh: boolean = false, externalSignal?: AbortSignal) => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const onExternalAbort = () => controller.abort();
      if (externalSignal) {
        if (externalSignal.aborted) {
          controller.abort();
        } else {
          externalSignal.addEventListener('abort', onExternalAbort, { once: true });
        }
      }

      const requestId = ++requestIdRef.current;
      setState((prev) => ({ ...prev, isLoading: true, isError: false, errorMessage: null }));

      try {
        const data = await GitHubApi.fetchPortfolioData(username, forceRefresh, controller.signal);
        if (controller.signal.aborted || requestId !== requestIdRef.current) {
          return;
        }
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
          fallbackReason: data.fallbackReason ?? null,
          lastSynced: data.lastSynced
        });
      } catch (err: unknown) {
        const isAbort =
          (err instanceof DOMException || err instanceof Error) && err.name === 'AbortError';
        if (isAbort || controller.signal.aborted || requestId !== requestIdRef.current) {
          return;
        }
        const errorMsg =
          err instanceof Error ? err.message : 'Impossible de récupérer les dépôts GitHub';
        setState((prev) => ({
          ...prev,
          isLoading: false,
          isError: true,
          errorMessage: errorMsg
        }));
      } finally {
        externalSignal?.removeEventListener('abort', onExternalAbort);
      }
    },
    [username]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadData(false, controller.signal);
    return () => {
      controller.abort();
      abortControllerRef.current?.abort();
    };
  }, [loadData]);

  // Filtered and Sorted Repositories
  const filteredRepos = useMemo(
    () =>
      filterAndSortRepos(state.repos, {
        searchQuery,
        selectedLanguage,
        sortBy
      }),
    [state.repos, searchQuery, selectedLanguage, sortBy]
  );

  const refetch = useCallback(() => loadData(true), [loadData]);

  return {
    ...state,
    username,
    searchQuery,
    setSearchQuery,
    selectedLanguage,
    setSelectedLanguage,
    sortBy,
    setSortBy,
    filteredRepos,
    refetch
  };
}
