import React from 'react';
import { Terminal, ArrowUp } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../config/portfolioConfig';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-subtle)',
        background: 'var(--bg-secondary)',
        padding: '3rem 0',
        position: 'relative',
        zIndex: 1
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.5rem'
          }}
        >
          {/* Brand & Sync info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '28px',
                  height: '28px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(56, 189, 248, 0.1)',
                  color: 'var(--accent-cyan)'
                }}
              >
                <Terminal size={15} />
              </div>
              <span className="font-heading" style={{ fontSize: '1.3rem', fontWeight: 800 }}>
                {PORTFOLIO_CONFIG.name}
              </span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Portfolio automatisé avec l'API GitHub REST v3. Aucune mise à jour manuelle requise.
            </p>
          </div>

          {/* Copyright & Scroll to top */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>
              © {new Date().getFullYear()} Tous droits réservés.
            </span>

            <button
              onClick={scrollToTop}
              className="btn btn-secondary"
              style={{
                padding: '0.5rem 0.8rem',
                fontSize: '0.8rem',
                borderRadius: 'var(--radius-full)'
              }}
              title="Retour en haut"
            >
              <ArrowUp size={15} />
              <span>Haut de page</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
