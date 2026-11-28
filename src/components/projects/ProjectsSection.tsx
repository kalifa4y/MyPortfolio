import React from 'react';
import { Search, Filter, ArrowUpDown, X, Layers, AlertCircle } from 'lucide-react';
import { GitHubRepo, LanguageStat } from '../../types/github';
import { RepoSortBy } from '../../services/repoFilters';
import { ProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  repos: GitHubRepo[];
  languages: LanguageStat[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedLanguage: string;
  onLanguageSelect: (lang: string) => void;
  sortBy: RepoSortBy;
  onSortChange: (sort: RepoSortBy) => void;
  isLoading: boolean;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  repos,
  languages,
  searchQuery,
  onSearchChange,
  selectedLanguage,
  onLanguageSelect,
  sortBy,
  onSortChange,
  isLoading
}) => {
  const trimmedQuery = searchQuery.trim();
  const hasLanguageFilter = selectedLanguage !== 'all';

  let emptyMessage = 'Aucun dépôt ne correspond aux filtres sélectionnés.';
  if (trimmedQuery && hasLanguageFilter) {
    emptyMessage = `Aucun dépôt ne correspond à « ${trimmedQuery} » pour le langage ${selectedLanguage}.`;
  } else if (trimmedQuery) {
    emptyMessage = `Aucun dépôt ne correspond à « ${trimmedQuery} ».`;
  } else if (hasLanguageFilter) {
    emptyMessage = `Aucun dépôt trouvé pour le langage ${selectedLanguage}.`;
  }

  return (
    <section id="projets" className="section-block">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="font-heading section-title">Projets</h2>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="glass-panel projects-toolbar">
          <div className="projects-toolbar-top">
            <div className="projects-search-wrap">
              <label htmlFor="project-search" className="sr-only">
                Rechercher un projet
              </label>
              <Search
                size={18}
                aria-hidden="true"
                className="projects-search-icon"
              />
              <input
                id="project-search"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Rechercher..."
                className="input-search"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Effacer la recherche"
                  title="Effacer la recherche"
                  className="projects-search-clear"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="projects-sort-wrap">
              <label htmlFor="project-sort" className="sr-only">
                Trier
              </label>
              <ArrowUpDown
                size={15}
                aria-hidden="true"
                style={{ color: 'var(--text-muted)', flexShrink: 0 }}
              />
              <select
                id="project-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as RepoSortBy)}
                className="projects-sort-select"
              >
                <option value="updated">Récents</option>
                <option value="stars">Étoiles</option>
                <option value="forks">Forks</option>
                <option value="name">A-Z</option>
              </select>
            </div>
          </div>

          <div className="projects-lang-bar">
            <Filter
              size={14}
              aria-hidden="true"
              style={{ color: 'var(--text-muted)', marginRight: '0.25rem', flexShrink: 0 }}
            />

            <button
              type="button"
              onClick={() => onLanguageSelect('all')}
              aria-pressed={selectedLanguage === 'all'}
              className={`pill filter-pill ${selectedLanguage === 'all' ? 'pill-active' : ''}`}
            >
              <span>Tous</span>
            </button>

            {languages.map((lang) => {
              const isSelected = selectedLanguage.toLowerCase() === lang.language.toLowerCase();
              return (
                <button
                  type="button"
                  key={lang.language}
                  onClick={() => onLanguageSelect(isSelected ? 'all' : lang.language)}
                  aria-pressed={isSelected}
                  className={`pill filter-pill ${isSelected ? 'pill-active' : ''}`}
                  style={{
                    borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border-subtle)'
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      backgroundColor: lang.color
                    }}
                  />
                  <span>{lang.language}</span>
                  <span style={{ opacity: 0.65, fontSize: '0.75rem' }}>({lang.count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Repositories Grid */}
        {isLoading ? (
          <div className="grid-projects">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="glass-card skeleton-shimmer"
                style={{
                  height: '240px',
                  borderRadius: 'var(--radius-lg)'
                }}
              />
            ))}
          </div>
        ) : repos.length > 0 ? (
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                marginBottom: '1.25rem',
                fontSize: '0.88rem',
                color: 'var(--text-muted)'
              }}
            >
              <Layers size={15} aria-hidden="true" />
              <span>
                {repos.length} projet{repos.length > 1 ? 's' : ''}
              </span>
            </div>

            <div className="grid-projects">
              {repos.map((repo) => (
                <ProjectCard key={repo.id} repo={repo} />
              ))}
            </div>
          </div>
        ) : (
          <div
            className="glass-panel"
            style={{
              padding: '3.5rem 2rem',
              textAlign: 'center',
              maxWidth: '480px',
              margin: '0 auto'
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'var(--bg-pill)',
                border: '1px solid var(--border-glow)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem',
                color: 'var(--accent-primary)'
              }}
            >
              <AlertCircle size={24} aria-hidden="true" />
            </div>
            <h3 className="font-heading" style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              Aucun projet trouvé
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
              {emptyMessage}
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onLanguageSelect('all');
              }}
              className="btn btn-secondary"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
