import React from 'react';
import { ArrowRight, Mail, Star, GitFork, BookOpen } from 'lucide-react';
import { GitHubUserProfile } from '../../types/github';
import { PORTFOLIO_CONFIG } from '../../config/portfolioConfig';
import { getSafeUrlForHosts } from '../../services/repoFilters';
import { GithubIcon } from '../common/Icons';

interface HeroSectionProps {
  profile: GitHubUserProfile | null;
  totalStars: number;
  totalForks: number;
  reposCount: number;
}

const DEFAULT_AVATAR_URL = 'https://avatars.githubusercontent.com/u/163609519?v=4';

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  totalStars,
  totalForks,
  reposCount
}) => {
  const bio = PORTFOLIO_CONFIG.bio;
  const avatarUrl =
    getSafeUrlForHosts(profile?.avatar_url, ['avatars.githubusercontent.com']) || DEFAULT_AVATAR_URL;
  const githubUrl =
    getSafeUrlForHosts(profile?.html_url, ['github.com']) || PORTFOLIO_CONFIG.socialLinks.github;
  const githubHandle = profile?.login || PORTFOLIO_CONFIG.defaultUsername;

  return (
    <section id="accueil" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Headline, Bio & Actions */}
          <div className="hero-content">
            <h1 className="font-heading hero-title">
              Développeur <br />
              <span className="accent-text">Web &amp; Mobile</span>
            </h1>

            <p className="hero-bio">{bio}</p>

            <div className="hero-actions">
              <a href="#projets" className="btn btn-primary">
                <span>Projets</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <GithubIcon size={17} />
                <span>@{githubHandle}</span>
              </a>

              <a href="#contact" className="btn btn-ghost">
                <Mail size={17} aria-hidden="true" />
                <span>Contact</span>
              </a>
            </div>
          </div>

          {/* Right Column: Avatar & Metrics */}
          <div className="hero-profile-col">
            <div className="hero-halo" aria-hidden="true" />

            <div className="animate-float hero-avatar-frame">
              <img
                src={avatarUrl}
                alt={PORTFOLIO_CONFIG.name}
                className="hero-avatar-img"
              />
            </div>

            <div className="hero-stats-grid">
              <div className="glass-card hero-stat-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    marginBottom: '0.3rem',
                    color: 'var(--text-secondary)'
                  }}
                >
                  <BookOpen size={16} aria-hidden="true" />
                </div>
                <div className="font-heading hero-stat-value">{reposCount}</div>
                <div className="hero-stat-label">Dépôts</div>
              </div>

              <div className="glass-card hero-stat-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    marginBottom: '0.3rem',
                    color: 'var(--accent-primary)'
                  }}
                >
                  <Star size={16} aria-hidden="true" />
                </div>
                <div className="font-heading hero-stat-value">{totalStars}</div>
                <div className="hero-stat-label">Étoiles</div>
              </div>

              <div className="glass-card hero-stat-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    marginBottom: '0.3rem',
                    color: 'var(--text-secondary)'
                  }}
                >
                  <GitFork size={16} aria-hidden="true" />
                </div>
                <div className="font-heading hero-stat-value">{totalForks}</div>
                <div className="hero-stat-label">Forks</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
