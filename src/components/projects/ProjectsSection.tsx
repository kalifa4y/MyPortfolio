import React from 'react';
import { Search, Filter, ArrowUpDown, X, Layers, Code2, AlertCircle } from 'lucide-react';
import { GitHubRepo, LanguageStat } from '../../types/github';
import { ProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  repos: GitHubRepo[];
  languages: LanguageStat[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedLanguage: string;
  onLanguageSelect: (lang: string) => void;
  sortBy: 'updated' | 'stars' | 'forks' | 'name';
  onSortChange: (sort: 'updated' | 'stars' | 'forks' | 'name') => void;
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
  return (
    <section
      id="projets"
      style={{
        position: 'relative',
        paddingTop: '6rem',
        paddingBottom: '6rem',
        zIndex: 1
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(56, 189, 248, 0.08)',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              color: 'var(--accent-cyan)',
              fontSize: '0.82rem',
              fontWeight: 600,
              marginBottom: '1rem'
            }}
          >
            <Code2 size={14} />
            <span>SYNCHRONISATION GITHUB TEMPS RÉEL</span>
          </div>

          <h2
            className="font-heading section-title"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.2rem)',
              fontWeight: 900,
              marginBottom: '1rem',
              letterSpacing: '-0.02em'
            }}
          >
            TOUS MES <span className="gradient-text-cyan">PROJETS OPEN-SOURCE</span>
          </h2>

          <p
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-secondary)',
              maxWidth: '620px',
              margin: '0 auto',
              lineHeight: 1.6
            }}
          >
            Chaque nouveau dépôt publié sur mon profil GitHub apparaît automatiquement ici sans aucune intervention manuelle.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div
          className="glass-panel"
          style={{
            padding: '1.25rem',
            marginBottom: '2.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}
        >
          {/* Top Row: Search input & Sort selector */}
          <div
            style={{
              display: 'flex',
              gap: '1rem',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap'
            }}
          >
            {/* Search Input */}
            <div style={{ position: 'relative', flex: '1 1 300px', maxWidth: '500px' }}>
              <Search
                size={18}
                style={{
                  position: 'absolute',
                  left: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-dim)'
                }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Rechercher par nom, mot-clé, technologie..."
                className="input-search"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  style={{
                    position: 'absolute',
                    right: '0.85rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer'
                  }}
                  title="Effacer la recherche"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)'
                }}
              >
                <ArrowUpDown size={14} />
                <span>Trier par :</span>
              </span>
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as any)}
                style={{
                  padding: '0.6rem 1rem',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-glass)',
                  borderRadius: 'var(--radius-full)',
                  color: 'var(--text-primary)',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  outline: 'none'
                }}
              >
                <option value="updated">Récemment mis à jour</option>
                <option value="stars">Plus d'étoiles</option>
                <option value="forks">Plus de forks</option>
                <option value="name">Nom alphabétique</option>
              </select>
            </div>
          </div>

          {/* Bottom Row: Language Pills Filter */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              flexWrap: 'wrap',
              borderTop: '1px solid var(--border-subtle)',
              paddingTop: '1rem'
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.82rem',
                color: 'var(--text-muted)',
                marginRight: '0.5rem'
              }}
            >
              <Filter size={13} />
              <span>Langages :</span>
            </span>

            {/* All Chip */}
            <button
              onClick={() => onLanguageSelect('all')}
              className={`pill ${selectedLanguage === 'all' ? 'pill-active' : ''}`}
              style={{ cursor: 'pointer', border: 'none' }}
            >
              <span>Tous</span>
            </button>

            {/* Language Chips */}
            {languages.map((lang) => {
              const isSelected = selectedLanguage.toLowerCase() === lang.language.toLowerCase();
              return (
                <button
                  key={lang.language}
                  onClick={() => onLanguageSelect(isSelected ? 'all' : lang.language)}
                  className={`pill ${isSelected ? 'pill-active' : ''}`}
                  style={{
                    cursor: 'pointer',
                    border: '1px solid',
                    borderColor: isSelected ? 'var(--accent-cyan)' : 'var(--border-subtle)'
                  }}
                >
                  <span
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      backgroundColor: lang.color
                    }}
                  />
                  <span>{lang.language}</span>
                  <span style={{ opacity: 0.6, fontSize: '0.75rem' }}>({lang.count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Repositories Grid */}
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
                justifyContent: 'space-between',
                marginBottom: '1.25rem',
                fontSize: '0.88rem',
                color: 'var(--text-muted)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Layers size={15} />
                <span>
                  Affichage de <strong style={{ color: 'var(--text-primary)' }}>{repos.length}</strong> projet{repos.length > 1 ? 's' : ''}
                </span>
              </div>
            </div>

            <div className="grid-projects">
              {repos.map((repo) => (
                <ProjectCard key={repo.id} repo={repo} />
              ))}
            </div>
          </div>
        ) : (
          /* Empty Search State */
          <div
            className="glass-panel"
            style={{
              padding: '4rem 2rem',
              textAlign: 'center',
              maxWidth: '500px',
              margin: '0 auto'
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'rgba(251, 191, 36, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem',
                color: 'var(--accent-amber)'
              }}
            >
              <AlertCircle size={24} />
            </div>
            <h3 className="font-heading" style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.5rem' }}>
              Aucun projet trouvé
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
              Aucun dépôt ne correspond à vos filtres actuels "{searchQuery}".
            </p>
            <button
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
