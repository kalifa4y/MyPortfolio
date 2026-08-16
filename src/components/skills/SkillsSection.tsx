import React from 'react';
import { Cpu, Code, Server, Terminal, ShieldCheck, CheckCircle2, PieChart } from 'lucide-react';
import { LanguageStat } from '../../types/github';
import { PORTFOLIO_CONFIG } from '../../config/portfolioConfig';

interface SkillsSectionProps {
  languages: LanguageStat[];
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'Frontend & UI': <Code size={18} style={{ color: 'var(--accent-cyan)' }} />,
  'Backend & Cloud': <Server size={18} style={{ color: 'var(--accent-violet)' }} />,
  'DevOps & Tooling': <Terminal size={18} style={{ color: 'var(--accent-emerald)' }} />
};

export const SkillsSection: React.FC<SkillsSectionProps> = ({ languages }) => {
  return (
    <section
      id="competences"
      style={{
        position: 'relative',
        paddingTop: '6rem',
        paddingBottom: '6rem',
        zIndex: 1
      }}
    >
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(129, 140, 248, 0.08)',
              border: '1px solid rgba(129, 140, 248, 0.25)',
              color: 'var(--accent-violet)',
              fontSize: '0.82rem',
              fontWeight: 600,
              marginBottom: '1rem'
            }}
          >
            <Cpu size={14} />
            <span>EXPERTISE & TECHNOLOGIES</span>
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
            STACK TECHNIQUE & <span className="gradient-text-violet">ANALYTIQUE GITHUB</span>
          </h2>

          <p
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-secondary)',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: 1.6
            }}
          >
            Panorama des technologies maîtrisées et répartition réelle des langages compilée depuis mes dépôts.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1fr)',
            gap: '2.5rem'
          }}
          className="skills-grid"
        >
          {/* Left Column: Dynamic GitHub Language Breakdown */}
          <div
            className="glass-panel"
            style={{
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                marginBottom: '1.5rem'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '36px',
                  height: '36px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(56, 189, 248, 0.1)',
                  color: 'var(--accent-cyan)'
                }}
              >
                <PieChart size={20} />
              </div>
              <div>
                <h3 className="font-heading" style={{ fontSize: '1.6rem', fontWeight: 800 }}>
                  Répartition des Langages (GitHub)
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Statistiques calculées dynamiquement selon les dépôts
                </p>
              </div>
            </div>

            {/* Language Progress Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '0.5rem' }}>
              {languages.slice(0, 6).map((lang) => (
                <div key={lang.language}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.4rem',
                      fontSize: '0.9rem'
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                      <span
                        style={{
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          backgroundColor: lang.color
                        }}
                      />
                      {lang.language}
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      {lang.percentage}% ({lang.count} dépôt{lang.count > 1 ? 's' : ''})
                    </span>
                  </div>

                  {/* Progress track */}
                  <div
                    style={{
                      width: '100%',
                      height: '8px',
                      borderRadius: 'var(--radius-full)',
                      background: 'rgba(255, 255, 255, 0.06)',
                      overflow: 'hidden'
                    }}
                  >
                    <div
                      style={{
                        width: `${lang.percentage}%`,
                        height: '100%',
                        backgroundColor: lang.color,
                        borderRadius: 'var(--radius-full)',
                        boxShadow: `0 0 8px ${lang.color}80`,
                        transition: 'width 0.8s ease-out'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Categorized Core Stack */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {PORTFOLIO_CONFIG.skills.map((cat) => (
              <div
                key={cat.category}
                className="glass-card"
                style={{
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-md)'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    marginBottom: '1rem'
                  }}
                >
                  {CATEGORY_ICONS[cat.category] || <ShieldCheck size={18} />}
                  <h4
                    className="font-heading"
                    style={{
                      fontSize: '1.4rem',
                      fontWeight: 800,
                      color: 'var(--text-primary)'
                    }}
                  >
                    {cat.category}
                  </h4>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.5rem'
                  }}
                >
                  {cat.items.map((skill) => (
                    <div
                      key={skill}
                      className="pill"
                      style={{
                        padding: '0.35rem 0.75rem',
                        fontSize: '0.85rem',
                        background: 'rgba(255, 255, 255, 0.04)',
                        borderColor: 'rgba(255, 255, 255, 0.08)'
                      }}
                    >
                      <CheckCircle2 size={13} style={{ color: 'var(--accent-cyan)' }} />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 850px) {
          .skills-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
