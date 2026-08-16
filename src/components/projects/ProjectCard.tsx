import React from 'react';
import { Star, GitFork, ExternalLink, Clock, Tag } from 'lucide-react';
import { GitHubRepo } from '../../types/github';
import { GithubIcon } from '../common/Icons';

interface ProjectCardProps {
  repo: GitHubRepo;
}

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

export const ProjectCard: React.FC<ProjectCardProps> = ({ repo }) => {
  const languageColor = (repo.language && LANGUAGE_COLORS[repo.language]) || '#94a3b8';
  
  // Format updated date
  const updatedDate = new Date(repo.pushed_at || repo.updated_at).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  return (
    <div
      className="glass-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '1.5rem',
        borderRadius: 'var(--radius-lg)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Top Bar: Language & Metrics */}
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem'
          }}
        >
          {/* Language Pill */}
          {repo.language ? (
            <div
              className="pill"
              style={{
                fontSize: '0.78rem',
                borderColor: `${languageColor}40`,
                background: `${languageColor}15`,
                color: '#f8fafc'
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: languageColor,
                  boxShadow: `0 0 6px ${languageColor}`
                }}
              />
              <span>{repo.language}</span>
            </div>
          ) : (
            <div className="pill" style={{ fontSize: '0.78rem' }}>
              <Tag size={12} />
              <span>Général</span>
            </div>
          )}

          {/* Stars & Forks Stats */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontSize: '0.82rem',
                color: 'var(--accent-amber)',
                fontWeight: 600
              }}
              title={`${repo.stargazers_count} étoiles`}
            >
              <Star size={14} />
              <span>{repo.stargazers_count}</span>
            </span>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontSize: '0.82rem',
                color: 'var(--accent-violet)',
                fontWeight: 600
              }}
              title={`${repo.forks_count} forks`}
            >
              <GitFork size={14} />
              <span>{repo.forks_count}</span>
            </span>
          </div>
        </div>

        {/* Repository Title (Darker Grotesque) */}
        <h3
          className="font-heading card-title"
          style={{
            fontSize: '1.6rem',
            fontWeight: 800,
            marginBottom: '0.65rem',
            color: 'var(--text-primary)',
            letterSpacing: '-0.01em',
            wordBreak: 'break-word'
          }}
        >
          {repo.name}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: '0.92rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.55,
            marginBottom: '1.25rem',
            minHeight: '2.8rem',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {repo.description || 'Dépôt de code et implémentation logicielle hébergée sur GitHub.'}
        </p>

        {/* Topic Tags */}
        {repo.topics && repo.topics.length > 0 && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '1.25rem'
            }}
          >
            {repo.topics.slice(0, 4).map((topic) => (
              <span
                key={topic}
                style={{
                  fontSize: '0.72rem',
                  padding: '0.2rem 0.55rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  color: 'var(--text-muted)'
                }}
              >
                #{topic}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Card Footer: Last updated & Action Links */}
      <div
        style={{
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 'auto'
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontSize: '0.75rem',
            color: 'var(--text-dim)'
          }}
        >
          <Clock size={12} />
          <span>{updatedDate}</span>
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {repo.homepage && (
            <a
              href={repo.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{
                padding: '0.4rem 0.75rem',
                fontSize: '0.8rem',
                color: 'var(--accent-cyan)'
              }}
              title="Ouvrir la démo live"
            >
              <ExternalLink size={14} />
              <span>Visiter</span>
            </a>
          )}

          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{
              padding: '0.4rem 0.85rem',
              fontSize: '0.8rem'
            }}
            title="Consulter le code source sur GitHub"
          >
            <GithubIcon size={14} />
            <span>Code</span>
          </a>
        </div>
      </div>
    </div>
  );
};
