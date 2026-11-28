import React from 'react';
import { Briefcase, GraduationCap, Award } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../config/portfolioConfig';

export const ExperienceSection: React.FC = () => {
  const { experience, education, highlights } = PORTFOLIO_CONFIG.parcours;

  return (
    <section id="parcours" className="section-block">
      <div className="container">
        <div className="section-header">
          <h2 className="font-heading section-title">Parcours</h2>
        </div>

        <div className="parcours-grid">
          {/* Card 1: Expérience & Distinctions */}
          <div className="glass-panel parcours-card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '1.25rem'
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
                  background: 'var(--accent-primary-glow)',
                  color: 'var(--accent-primary-soft)',
                  flexShrink: 0
                }}
              >
                <Briefcase size={18} aria-hidden="true" />
              </div>
              <h3 className="font-heading" style={{ fontSize: '1.35rem', fontWeight: 600 }}>
                Expérience
              </h3>
            </div>

            <div className="parcours-list">
              {experience.map((item) => (
                <div key={`${item.role}-${item.org}`} className="parcours-item">
                  <div className="parcours-item-header">
                    <h4
                      className="font-heading"
                      style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)' }}
                    >
                      {item.role}
                    </h4>
                    <span className="parcours-period">{item.period}</span>
                  </div>

                  <p className="parcours-org">
                    {item.org} - {item.location}
                  </p>

                  <ul className="parcours-bullets">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: '1.75rem',
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--border-subtle)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  marginBottom: '0.85rem'
                }}
              >
                <Award size={17} style={{ color: 'var(--accent-primary-soft)' }} aria-hidden="true" />
                <h4
                  className="font-heading"
                  style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)' }}
                >
                  Distinctions &amp; Langues
                </h4>
              </div>

              <div className="parcours-chips">
                {highlights.map((highlight) => (
                  <span key={highlight} className="pill">
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Formation */}
          <div className="glass-panel parcours-card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '1.25rem'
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
                  background: 'var(--accent-primary-glow)',
                  color: 'var(--accent-primary-soft)',
                  flexShrink: 0
                }}
              >
                <GraduationCap size={18} aria-hidden="true" />
              </div>
              <h3 className="font-heading" style={{ fontSize: '1.35rem', fontWeight: 600 }}>
                Formation
              </h3>
            </div>

            <div className="parcours-list">
              {education.map((edu) => (
                <div key={`${edu.degree}-${edu.period}`} className="parcours-item">
                  <div className="parcours-item-header">
                    <h4
                      className="font-heading"
                      style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)' }}
                    >
                      {edu.degree}
                    </h4>
                    <span className="parcours-period">{edu.period}</span>
                  </div>

                  <p className="parcours-org">
                    {edu.school} - {edu.location}
                  </p>

                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{edu.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
