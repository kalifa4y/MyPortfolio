import React from 'react';
import { Code, Database, Terminal, ShieldCheck, CheckCircle2, PieChart } from 'lucide-react';
import { LanguageStat } from '../../types/github';
import { PORTFOLIO_CONFIG } from '../../config/portfolioConfig';

interface SkillsSectionProps {
  languages: LanguageStat[];
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'Web & Frameworks': (
    <Code size={18} style={{ color: 'var(--accent-primary-soft)' }} aria-hidden="true" />
  ),
  'Bases de données': (
    <Database size={18} style={{ color: 'var(--text-secondary)' }} aria-hidden="true" />
  ),
  'Systèmes & Outils': (
    <Terminal size={18} style={{ color: 'var(--accent-primary-soft)' }} aria-hidden="true" />
  )
};

export const SkillsSection: React.FC<SkillsSectionProps> = ({ languages }) => {
  return (
    <section id="competences" className="section-block">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <h2 className="font-heading section-title">Compétences</h2>
        </div>

        {/* 2-Column Layout */}
        <div className="skills-grid">
          {/* Left Column: Dynamic GitHub Language Breakdown */}
          <div className="glass-panel skills-panel">
            <div className="skill-lang-header">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '36px',
                  height: '36px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--accent-primary-glow)',
                  color: 'var(--accent-primary-soft)',
                  flexShrink: 0
                }}
              >
                <PieChart size={18} aria-hidden="true" />
              </div>
              <h3 className="font-heading" style={{ fontSize: '1.35rem', fontWeight: 600 }}>
                Langages
              </h3>
            </div>

            {/* Language Progress Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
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
                        aria-hidden="true"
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

                  <div
                    style={{
                      width: '100%',
                      height: '8px',
                      borderRadius: 'var(--radius-full)',
                      background: 'var(--bg-pill)',
                      overflow: 'hidden'
                    }}
                  >
                    <div
                      style={{
                        width: `${lang.percentage}%`,
                        height: '100%',
                        backgroundColor: lang.color,
                        borderRadius: 'var(--radius-full)',
                        transition: 'width 0.8s ease-out'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Categorized Core Stack */}
          <div className="skills-cards-col">
            {PORTFOLIO_CONFIG.skills.map((cat) => (
              <div key={cat.category} className="glass-card skills-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    marginBottom: '1rem'
                  }}
                >
                  {CATEGORY_ICONS[cat.category] || (
                    <ShieldCheck size={18} style={{ color: 'var(--text-secondary)' }} aria-hidden="true" />
                  )}
                  <h3
                    className="font-heading"
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)'
                    }}
                  >
                    {cat.category}
                  </h3>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.5rem'
                  }}
                >
                  {cat.items.map((skill) => (
                    <div key={skill} className="pill skill-pill">
                      <CheckCircle2
                        size={13}
                        style={{ color: 'var(--accent-primary-soft)' }}
                        aria-hidden="true"
                      />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
