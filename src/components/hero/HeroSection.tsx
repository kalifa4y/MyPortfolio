import React from 'react';
import { Sparkles, ArrowRight, Mail, MapPin, Smartphone, Globe, Star, GitFork, BookOpen } from 'lucide-react';
import { GitHubUserProfile } from '../../types/github';
import { PORTFOLIO_CONFIG } from '../../config/portfolioConfig';
import { GithubIcon } from '../common/Icons';

interface HeroSectionProps {
  profile: GitHubUserProfile | null;
  totalStars: number;
  totalForks: number;
  reposCount: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  totalStars,
  totalForks,
  reposCount
}) => {
  const name = profile?.name || PORTFOLIO_CONFIG.name;
  const bio = profile?.bio || PORTFOLIO_CONFIG.bio;
  const location = profile?.location || PORTFOLIO_CONFIG.location;
  const avatarUrl = profile?.avatar_url || 'https://avatars.githubusercontent.com/u/163609519?v=4';
  const githubUrl = profile?.html_url || PORTFOLIO_CONFIG.socialLinks.github;

  return (
    <section
      id="accueil"
      style={{
        position: 'relative',
        paddingTop: '8rem',
        paddingBottom: '5rem',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)',
            gap: '3.5rem',
            alignItems: 'center'
          }}
          className="hero-grid"
        >
          {/* Left Column: Hero Text & Call-to-Actions */}
          <div>
            {/* Status Pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.4rem 0.9rem',
                borderRadius: 'var(--radius-full)',
                background: 'rgba(52, 211, 153, 0.1)',
                border: '1px solid rgba(52, 211, 153, 0.3)',
                color: 'var(--accent-emerald)',
                fontSize: '0.85rem',
                fontWeight: 600,
                marginBottom: '1.5rem'
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-emerald)',
                  boxShadow: '0 0 10px var(--accent-emerald)'
                }}
              />
              <span>Disponible pour de nouveaux projets</span>
            </div>

            {/* Name Badge */}
            <div
              className="font-heading"
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                fontWeight: 700,
                color: 'var(--accent-cyan)',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                marginBottom: '0.5rem'
              }}
            >
              {name}
            </div>

            {/* Main Headline with Darker Grotesque */}
            <h1
              className="font-heading"
              style={{
                fontSize: 'clamp(3.2rem, 7.5vw, 5.5rem)',
                fontWeight: 900,
                lineHeight: 0.92,
                marginBottom: '1.25rem',
                letterSpacing: '-0.02em'
              }}
            >
              DÉVELOPPEUR <br />
              <span className="gradient-text-cyan">WEB & MOBILE</span>
            </h1>

            {/* Subtitle / Bio */}
            <p
              style={{
                fontSize: 'clamp(1.05rem, 2vw, 1.2rem)',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                maxWidth: '560px',
                marginBottom: '2rem'
              }}
            >
              {bio}
            </p>

            {/* Metadata Tags (Location, Experience) */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.75rem',
                marginBottom: '2.5rem'
              }}
            >
              <div className="pill">
                <MapPin size={14} style={{ color: 'var(--accent-cyan)' }} />
                <span>{location}</span>
              </div>
              <div className="pill">
                <Globe size={14} style={{ color: 'var(--accent-violet)' }} />
                <span>Applications Web Réactives</span>
              </div>
              <div className="pill">
                <Smartphone size={14} style={{ color: 'var(--accent-emerald)' }} />
                <span>Développement Mobile</span>
              </div>
              <div className="pill">
                <Sparkles size={14} style={{ color: 'var(--accent-amber)' }} />
                <span>GitHub Synchronisé en Direct</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem'
              }}
            >
              <a href="#projets" className="btn btn-primary" style={{ padding: '0.8rem 1.6rem', fontSize: '1rem' }}>
                <span>Explorer mes projets</span>
                <ArrowRight size={18} />
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ padding: '0.8rem 1.4rem', fontSize: '1rem' }}
              >
                <GithubIcon size={18} />
                <span>Profil GitHub (@{profile?.login || PORTFOLIO_CONFIG.defaultUsername})</span>
              </a>

              <a href="#contact" className="btn btn-ghost" style={{ padding: '0.8rem 1.2rem', fontSize: '1rem' }}>
                <Mail size={18} />
                <span>Me Contacter</span>
              </a>
            </div>
          </div>

          {/* Right Column: Dynamic Profile Halo & Live Stat Cards */}
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {/* Glowing Backdrop Circle */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '320px',
                height: '320px',
                background: 'radial-gradient(circle, rgba(56, 189, 248, 0.18) 0%, rgba(129, 140, 248, 0.1) 50%, transparent 70%)',
                borderRadius: '50%',
                filter: 'blur(30px)',
                zIndex: 0
              }}
            />

            {/* Avatar Frame */}
            <div
              className="animate-float"
              style={{
                position: 'relative',
                zIndex: 1,
                width: '240px',
                height: '240px',
                borderRadius: 'var(--radius-xl)',
                padding: '6px',
                background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.6), rgba(129, 140, 248, 0.2), rgba(255, 255, 255, 0.1))',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(56, 189, 248, 0.25)',
                marginBottom: '2rem'
              }}
            >
              <img
                src={avatarUrl}
                alt={name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: 'calc(var(--radius-xl) - 6px)',
                  display: 'block'
                }}
              />
            </div>

            {/* Live Metrics Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.85rem',
                width: '100%',
                maxWidth: '400px',
                zIndex: 1
              }}
            >
              {/* Repos Count */}
              <div className="glass-card" style={{ padding: '0.85rem 1rem', textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.25rem', color: 'var(--accent-cyan)' }}>
                  <BookOpen size={16} />
                </div>
                <div className="font-heading" style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {reposCount}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  Dépôts Publics
                </div>
              </div>

              {/* Total Stars */}
              <div className="glass-card" style={{ padding: '0.85rem 1rem', textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.25rem', color: 'var(--accent-amber)' }}>
                  <Star size={16} />
                </div>
                <div className="font-heading" style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {totalStars}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  Étoiles GitHub
                </div>
              </div>

              {/* Total Forks */}
              <div className="glass-card" style={{ padding: '0.85rem 1rem', textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.25rem', color: 'var(--accent-violet)' }}>
                  <GitFork size={16} />
                </div>
                <div className="font-heading" style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {totalForks}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  Forks Cumulés
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-grid > div:first-child {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </section>
  );
};
