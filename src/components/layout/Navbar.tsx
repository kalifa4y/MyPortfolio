import React, { useState, useEffect } from 'react';
import { Terminal, RefreshCw, User, Check, Palette } from 'lucide-react';
import { useScrollSpy } from '../../hooks/useScrollSpy';

interface NavbarProps {
  username: string;
  onUsernameChange: (newUsername: string) => void;
  onRefresh: () => void;
  isLoading: boolean;
  isFallback: boolean;
  lastSynced: Date | null;
}

const THEMES = [
  { id: 'emerald', name: 'Cyber Emerald', color: '#10b981' },
  { id: 'sunset', name: 'Sunset Gold', color: '#f59e0b' },
  { id: 'violet', name: 'Electric Violet', color: '#8b5cf6' },
  { id: 'azure', name: 'Azure Space', color: '#00d2ff' }
];

export const Navbar: React.FC<NavbarProps> = ({
  username,
  onUsernameChange,
  onRefresh,
  isLoading
}) => {
  const activeSection = useScrollSpy(['accueil', 'projets', 'competences', 'contact']);
  const [isChangingUser, setIsChangingUser] = useState(false);
  const [inputUser, setInputUser] = useState(username);
  const [currentTheme, setCurrentTheme] = useState<string>(() => {
    return localStorage.getItem('portfolio_theme') || 'emerald';
  });
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('portfolio_theme', currentTheme);
  }, [currentTheme]);

  const cycleTheme = (themeId: string) => {
    setCurrentTheme(themeId);
    setShowThemeMenu(false);
  };

  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUser.trim() && inputUser.trim() !== username) {
      onUsernameChange(inputUser.trim());
    }
    setIsChangingUser(false);
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: '1rem',
        left: 0,
        right: 0,
        zIndex: 50,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 1rem'
      }}
    >
      <nav
        className="glass-panel"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.65rem 1.25rem',
          maxWidth: '1100px',
          width: '100%',
          gap: '1rem',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)'
        }}
      >
        {/* Brand */}
        <a
          href="#accueil"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            textDecoration: 'none',
            color: 'var(--text-primary)'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '34px',
              height: '34px',
              borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, var(--accent-cyan-glow), rgba(255, 255, 255, 0.05))',
              border: '1px solid var(--border-glow)',
              color: 'var(--accent-primary)'
            }}
          >
            <Terminal size={18} />
          </div>
          <span
            className="font-heading"
            style={{
              fontSize: '1.4rem',
              fontWeight: 800,
              letterSpacing: '-0.02em'
            }}
          >
            KALIFA.<span style={{ color: 'var(--accent-primary)' }}>DEV</span>
          </span>
        </a>

        {/* Navigation Links */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}
          className="desktop-nav"
        >
          {[
            { id: 'accueil', label: 'Accueil' },
            { id: 'projets', label: 'Projets GitHub' },
            { id: 'competences', label: 'Compétences' },
            { id: 'contact', label: 'Contact' }
          ].map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                style={{
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  background: isActive ? 'var(--accent-cyan-glow)' : 'transparent',
                  borderRadius: 'var(--radius-full)',
                  textDecoration: 'none',
                  transition: 'all var(--transition-fast)'
                }}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Controls: Theme Switcher, Live GitHub Badge, User Switcher, Refresh */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', position: 'relative' }}>
          {/* Theme Palette Switcher Dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className="btn btn-ghost"
              style={{
                padding: '0.45rem 0.65rem',
                fontSize: '0.8rem',
                color: 'var(--accent-primary)',
                border: '1px solid var(--border-glass)',
                borderRadius: 'var(--radius-full)'
              }}
              title="Changer la palette de couleurs"
            >
              <Palette size={15} />
            </button>

            {showThemeMenu && (
              <div
                className="glass-panel"
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 0.6rem)',
                  right: 0,
                  padding: '0.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                  minWidth: '170px',
                  boxShadow: '0 12px 30px rgba(0, 0, 0, 0.6)',
                  zIndex: 100
                }}
              >
                {THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => cycleTheme(theme.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      padding: '0.4rem 0.6rem',
                      borderRadius: 'var(--radius-sm)',
                      background: currentTheme === theme.id ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                      border: 'none',
                      color: currentTheme === theme.id ? '#ffffff' : 'var(--text-secondary)',
                      fontSize: '0.82rem',
                      fontWeight: currentTheme === theme.id ? 600 : 400,
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all var(--transition-fast)'
                    }}
                  >
                    <span
                      style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        backgroundColor: theme.color,
                        boxShadow: `0 0 8px ${theme.color}`
                      }}
                    />
                    <span>{theme.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Clean GitHub Live Synchronized Badge */}
          <div
            className="pill"
            style={{
              fontSize: '0.8rem',
              borderColor: 'rgba(16, 185, 129, 0.3)',
              background: 'rgba(16, 185, 129, 0.08)',
              color: 'var(--accent-primary)',
              fontWeight: 600,
              gap: '0.45rem'
            }}
            title="Dépôts synchronisés en direct avec l'API GitHub"
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent-primary)',
                boxShadow: '0 0 10px var(--accent-primary)'
              }}
            />
            <span style={{ letterSpacing: '0.02em' }}>Live GitHub : @{username}</span>
          </div>

          {/* User Changer Button */}
          {!isChangingUser ? (
            <button
              onClick={() => setIsChangingUser(true)}
              className="btn btn-ghost"
              style={{ padding: '0.4rem 0.6rem', fontSize: '0.8rem' }}
              title="Changer de compte GitHub"
            >
              <User size={15} />
            </button>
          ) : (
            <form onSubmit={handleUserSubmit} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <input
                type="text"
                value={inputUser}
                onChange={(e) => setInputUser(e.target.value)}
                placeholder="Pseudo GitHub..."
                autoFocus
                style={{
                  padding: '0.25rem 0.55rem',
                  fontSize: '0.8rem',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--accent-primary)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--text-primary)',
                  width: '110px'
                }}
              />
              <button
                type="submit"
                className="btn btn-primary"
                style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
              >
                <Check size={14} />
              </button>
            </form>
          )}

          {/* Live Refresh Button */}
          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="btn btn-secondary"
            style={{
              padding: '0.45rem 0.75rem',
              fontSize: '0.8rem'
            }}
            title="Re-synchroniser les dépôts GitHub en temps réel"
          >
            <RefreshCw
              size={14}
              style={{
                animation: isLoading ? 'radar-pulse 1s linear infinite' : 'none',
                transform: isLoading ? 'rotate(180deg)' : 'none',
                transition: 'transform 0.4s ease'
              }}
            />
            <span style={{ display: 'none' }} className="desktop-text">Actualiser</span>
          </button>
        </div>
      </nav>
    </header>
  );
};
