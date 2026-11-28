import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../config/portfolioConfig';
import { BrandLogo } from '../common/BrandLogo';
import { GithubIcon, TikTokIcon } from '../common/Icons';

const FOOTER_LINKS = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'projets', label: 'Projets' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'competences', label: 'Stack' },
  { id: 'contact', label: 'Contact' }
] as const;

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top-bar">
          <nav className="footer-nav" aria-label="Navigation pied de page">
            {FOOTER_LINKS.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="footer-nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="footer-meta">
            <a
              href={PORTFOLIO_CONFIG.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary footer-social-link"
              aria-label="Profil GitHub @kalifa4y"
              title="GitHub @kalifa4y"
            >
              <GithubIcon size={17} />
            </a>

            <a
              href={PORTFOLIO_CONFIG.socialLinks.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary footer-social-link"
              aria-label="Profil TikTok @kalifa4y"
              title="TikTok @kalifa4y"
            >
              <TikTokIcon size={17} />
            </a>

            <span className="footer-copy">© {new Date().getFullYear()}</span>

            <button
              type="button"
              onClick={scrollToTop}
              className="btn btn-secondary footer-top-btn"
              aria-label="Retour en haut de la page"
              title="Retour en haut de la page"
            >
              <ArrowUp size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="footer-giant-stage">
        <div className="footer-giant-brand">
          <BrandLogo variant="giant" />
        </div>
      </div>
    </footer>
  );
};
