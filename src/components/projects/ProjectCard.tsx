import React, { useEffect, useRef, useState } from 'react';
import {
  Star,
  GitFork,
  ExternalLink,
  Clock,
  Tag,
  ChevronLeft,
  ChevronRight,
  Globe
} from 'lucide-react';
import { GitHubRepo } from '../../types/github';
import { PORTFOLIO_CONFIG } from '../../config/portfolioConfig';
import { getProjectPreviews } from '../../config/projectPreviews';
import { getLanguageColor } from '../../services/languageColors';
import { getRepoDisplayName, getSafeHttpUrl, getSafeUrlForHosts } from '../../services/repoFilters';
import { GithubIcon } from '../common/Icons';

interface ProjectCardProps {
  repo: GitHubRepo;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ repo }) => {
  const displayName = getRepoDisplayName(repo.name);
  const languageColor = getLanguageColor(repo.language);
  const safeHomepage = getSafeHttpUrl(repo.homepage);
  const safeRepoUrl =
    getSafeUrlForHosts(repo.html_url, ['github.com']) || PORTFOLIO_CONFIG.socialLinks.github;
  const previewHref = safeHomepage || safeRepoUrl;

  const localPreviews = getProjectPreviews(repo.name);
  const slides =
    localPreviews.length > 0
      ? localPreviews
      : repo.full_name
        ? [`https://opengraph.githubassets.com/1/${repo.full_name}`]
        : [];

  const [activeSlide, setActiveSlide] = useState(0);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});

  const manualLockRef = useRef(false);
  const pinnedByClickRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const horizontalSwipeRef = useRef<boolean | null>(null);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    setActiveSlide(0);
    setDragOffsetPx(0);
    setFailedSlides({});
    manualLockRef.current = false;
    pinnedByClickRef.current = false;
  }, [repo.id, slides.length]);

  const handleMouseEnter = () => {
    pinnedByClickRef.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (slides.length <= 1 || prefersReducedMotion || manualLockRef.current) {
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;

    const rawRatio = (e.clientX - rect.left) / rect.width;
    const clampedRatio = Math.min(Math.max(rawRatio, 0), 0.9999);
    const targetSlide = Math.floor(clampedRatio * slides.length);

    if (targetSlide !== activeSlide) {
      setActiveSlide(targetSlide);
    }
  };

  const handleMouseLeave = () => {
    manualLockRef.current = false;
    if (!pinnedByClickRef.current) {
      setActiveSlide(0);
    }
  };

  const handlePrev = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (slides.length <= 1) return;
    manualLockRef.current = true;
    pinnedByClickRef.current = true;
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (slides.length <= 1) return;
    manualLockRef.current = true;
    pinnedByClickRef.current = true;
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const handleSelectSlide = (e: React.MouseEvent<HTMLButtonElement>, idx: number) => {
    e.preventDefault();
    e.stopPropagation();
    manualLockRef.current = true;
    pinnedByClickRef.current = true;
    setActiveSlide(idx);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.changedTouches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    horizontalSwipeRef.current = null;
    setDragOffsetPx(0);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = e.changedTouches[0];
    if (!start || !touch || slides.length <= 1) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (horizontalSwipeRef.current === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      horizontalSwipeRef.current = Math.abs(dx) > Math.abs(dy);
    }

    if (horizontalSwipeRef.current === true) {
      setDragOffsetPx(dx);
    }
  };

  const handleTouchEnd = () => {
    const wasHorizontal = horizontalSwipeRef.current === true;
    const finalOffset = dragOffsetPx;

    touchStartRef.current = null;
    horizontalSwipeRef.current = null;
    setDragOffsetPx(0);

    if (!wasHorizontal || slides.length <= 1 || Math.abs(finalOffset) < 35) {
      return;
    }

    pinnedByClickRef.current = true;
    if (finalOffset < 0) {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    } else {
      setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
    }
  };

  const updatedDate = new Date(repo.pushed_at || repo.updated_at).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const trackTransform =
    dragOffsetPx !== 0
      ? `translateX(calc(-${activeSlide * 100}% + ${dragOffsetPx}px))`
      : `translateX(-${activeSlide * 100}%)`;

  return (
    <article className="glass-card project-card">
      <div
        className="project-carousel"
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {slides.length === 0 ? (
          <a
            href={previewHref}
            target="_blank"
            rel="noopener noreferrer"
            className="project-carousel-fallback"
            aria-label={`Ouvrir ${displayName}`}
          >
            <Globe size={20} aria-hidden="true" />
            <span>{displayName}</span>
          </a>
        ) : (
          <>
            <div
              className="project-carousel-track"
              style={{
                transform: trackTransform,
                transition: dragOffsetPx !== 0 ? 'none' : undefined
              }}
            >
              {slides.map((src, idx) => (
                <div key={`${repo.id}-slide-${idx}`} className="project-carousel-slide">
                  <a
                    href={previewHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ouvrir ${displayName} - aperçu ${idx + 1}`}
                    style={{ display: 'block', width: '100%', height: '100%' }}
                  >
                    {failedSlides[idx] ? (
                      <div className="project-carousel-fallback">
                        <Globe size={20} aria-hidden="true" />
                        <span>{displayName}</span>
                      </div>
                    ) : (
                      <img
                        src={src}
                        alt={`${displayName} - aperçu ${idx + 1}`}
                        className="project-carousel-img"
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedSlides((prev) => ({
                            ...prev,
                            [idx]: true
                          }))
                        }
                      />
                    )}
                  </a>
                </div>
              ))}
            </div>

            {slides.length > 1 && (
              <>
                <span className="project-carousel-counter" aria-hidden="true">
                  {activeSlide + 1} / {slides.length}
                </span>

                <button
                  type="button"
                  className="project-carousel-btn project-carousel-prev"
                  onClick={handlePrev}
                  aria-label="Capture précédente"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="project-carousel-btn project-carousel-next"
                  onClick={handleNext}
                  aria-label="Capture suivante"
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>

                <div className="project-carousel-bars">
                  {slides.map((_, idx) => (
                    <button
                      type="button"
                      key={idx}
                      className={`project-carousel-bar ${
                        idx === activeSlide ? 'project-carousel-bar-active' : ''
                      }`}
                      onClick={(e) => handleSelectSlide(e, idx)}
                      aria-label={`Afficher l'aperçu ${idx + 1}`}
                      aria-pressed={idx === activeSlide}
                    >
                      <span className="project-carousel-bar-fill" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>

      <div className="project-card-body">
        <div className="project-card-top">
          {repo.language ? (
            <div
              className="pill"
              style={{
                fontSize: '0.78rem',
                borderColor: `${languageColor}40`,
                background: `${languageColor}15`,
                color: 'var(--text-primary)'
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: languageColor
                }}
              />
              <span>{repo.language}</span>
            </div>
          ) : (
            <div className="pill" style={{ fontSize: '0.78rem' }}>
              <Tag size={12} aria-hidden="true" />
              <span>Général</span>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontSize: '0.82rem',
                color: 'var(--accent-primary-soft)',
                fontWeight: 600
              }}
              title={`${repo.stargazers_count} étoiles`}
              aria-label={`${repo.stargazers_count} étoiles`}
            >
              <Star size={14} aria-hidden="true" />
              <span>{repo.stargazers_count}</span>
            </span>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontSize: '0.82rem',
                color: 'var(--text-muted)',
                fontWeight: 600
              }}
              title={`${repo.forks_count} forks`}
              aria-label={`${repo.forks_count} forks`}
            >
              <GitFork size={14} aria-hidden="true" />
              <span>{repo.forks_count}</span>
            </span>
          </div>
        </div>

        <h3
          className="font-heading card-title"
          style={{
            fontSize: '1.4rem',
            fontWeight: 400,
            marginBottom: '0.6rem',
            color: 'var(--text-primary)',
            letterSpacing: '-0.015em',
            wordBreak: 'break-word'
          }}
        >
          {displayName}
        </h3>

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
          {repo.description || 'Aucune description fournie sur GitHub.'}
        </p>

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
                  background: 'var(--bg-pill)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-muted)'
                }}
              >
                #{topic}
              </span>
            ))}
          </div>
        )}

        <div className="project-card-footer">
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.75rem',
              color: 'var(--text-dim)'
            }}
          >
            <Clock size={12} aria-hidden="true" />
            <span>{updatedDate}</span>
          </span>

          <div className="project-card-actions">
            {safeHomepage && (
              <a
                href={safeHomepage}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.82rem'
                }}
                aria-label={`Ouvrir la démo de ${displayName}`}
                title={`Ouvrir la démo de ${displayName}`}
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>Visiter</span>
              </a>
            )}

            <a
              href={safeRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{
                padding: '0.45rem 0.9rem',
                fontSize: '0.82rem'
              }}
              aria-label={`Consulter le code source de ${displayName} sur GitHub`}
              title={`Consulter le code source de ${displayName} sur GitHub`}
            >
              <GithubIcon size={14} />
              <span>Code</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
