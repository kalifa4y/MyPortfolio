import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw, Menu, X } from 'lucide-react';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { BrandLogo } from '../common/BrandLogo';

export interface NavbarProps {
  username: string;
  onRefresh: () => void;
  isLoading: boolean;
  isFallback: boolean;
  isError: boolean;
  errorMessage: string | null;
  lastSynced: Date | null;
}

const NAV_ITEMS = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'projets', label: 'Projets' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'competences', label: 'Stack' },
  { id: 'contact', label: 'Contact' }
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export const Navbar: React.FC<NavbarProps> = ({
  username,
  onRefresh,
  isLoading,
  isFallback,
  isError,
  errorMessage,
  lastSynced
}) => {
  const activeSection = useScrollSpy(SECTION_IDS);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const shellRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleMouseDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (shellRef.current && !shellRef.current.contains(target)) {
        setIsMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const syncTimeLabel = lastSynced
    ? lastSynced.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    : null;

  const showStatusBadge = isError || isFallback;
  const statusConfig = isError
    ? {
        className: 'pill navbar-status-badge status-error',
        text: 'Hors-ligne',
        title: errorMessage || 'Synchronisation GitHub indisponible'
      }
    : {
        className: 'pill navbar-status-badge status-warning',
        text: 'Aperçu local',
        title: syncTimeLabel
          ? `Données de secours affichées (sync ${syncTimeLabel})`
          : 'Données de secours affichées'
      };

  return (
    <header className="site-header">
      <div className="navbar-shell" ref={shellRef}>
        <nav className="glass-panel navbar-bar" aria-label="Navigation principale">
          {/* Brand */}
          <a href="#accueil" className="navbar-brand">
            <BrandLogo />
          </a>

          {/* Desktop Navigation Links */}
          <div className="desktop-nav">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Controls: Status Badge (fallback/error only), Refresh, Mobile Toggle */}
          <div className="navbar-controls">
            {showStatusBadge && (
              <div
                className={`${statusConfig.className} navbar-status-desktop`}
                title={statusConfig.title}
              >
                <span className="navbar-status-dot" aria-hidden="true" />
                <span>{statusConfig.text}</span>
              </div>
            )}

            <button
              type="button"
              onClick={onRefresh}
              disabled={isLoading}
              className="btn btn-secondary navbar-icon-btn"
              aria-label="Actualiser les dépôts GitHub"
              title={`Actualiser les dépôts GitHub (@${username})`}
            >
              <RefreshCw
                size={15}
                className={isLoading ? 'icon-spin' : undefined}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="btn btn-ghost mobile-menu-btn"
              aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isMobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Drawer */}
        {isMobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            className="glass-panel mobile-drawer"
            aria-label="Navigation mobile"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {item.label}
                </a>
              );
            })}

            {showStatusBadge && (
              <div className="mobile-drawer-status">
                <div className={statusConfig.className} title={statusConfig.title}>
                  <span className="navbar-status-dot" aria-hidden="true" />
                  <span>{statusConfig.text}</span>
                </div>
              </div>
            )}
          </nav>
        )}
      </div>
    </header>
  );
};
