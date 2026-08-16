import React, { useState } from 'react';
import { Mail, Copy, Check, MessageSquare, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PORTFOLIO_CONFIG } from '../../config/portfolioConfig';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../common/Icons';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = PORTFOLIO_CONFIG.email;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);

    // Trigger subtle confetti burst
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#f59e0b', '#ec4899', '#10b981', '#8b5cf6', '#00d2ff']
    });

    setTimeout(() => {
      setCopied(false);
    }, 3000);
  };

  return (
    <section
      id="contact"
      style={{
        position: 'relative',
        paddingTop: '6rem',
        paddingBottom: '8rem',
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
              background: 'rgba(52, 211, 153, 0.08)',
              border: '1px solid rgba(52, 211, 153, 0.25)',
              color: 'var(--accent-emerald)',
              fontSize: '0.82rem',
              fontWeight: 600,
              marginBottom: '1rem'
            }}
          >
            <MessageSquare size={14} />
            <span>DISCUTONS DE VOTRE PROCHAIN PROJET</span>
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
            ENTRONS EN <span className="gradient-text-emerald">CONTACT</span>
          </h2>

          <p
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-secondary)',
              maxWidth: '560px',
              margin: '0 auto',
              lineHeight: 1.6
            }}
          >
            Que vous ayez une opportunité d’emploi, un projet freelance ou une idée open-source, je serais ravi d'échanger avec vous.
          </p>
        </div>

        {/* Contact Glass Card Hub */}
        <div
          className="glass-panel"
          style={{
            maxWidth: '750px',
            margin: '0 auto',
            padding: '3rem 2.5rem',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Subtle Accent Glow */}
          <div
            style={{
              position: 'absolute',
              top: '-80px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '260px',
              height: '160px',
              background: 'radial-gradient(circle, rgba(52, 211, 153, 0.18) 0%, transparent 70%)',
              borderRadius: '50%',
              filter: 'blur(30px)',
              pointerEvents: 'none'
            }}
          />

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '60px',
              height: '60px',
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, rgba(52, 211, 153, 0.2), rgba(56, 189, 248, 0.2))',
              border: '1px solid rgba(52, 211, 153, 0.4)',
              color: 'var(--accent-emerald)',
              marginBottom: '1.5rem'
            }}
          >
            <Mail size={28} />
          </div>

          <h3
            className="font-heading"
            style={{
              fontSize: '2rem',
              fontWeight: 800,
              marginBottom: '0.75rem',
              color: 'var(--text-primary)'
            }}
          >
            {email}
          </h3>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
            Copiez mon adresse e-mail en un clic ou écrivez-moi directement.
          </p>

          {/* Action Buttons */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '2.5rem'
            }}
          >
            <button
              onClick={handleCopyEmail}
              className={`btn ${copied ? 'btn-primary' : 'btn-secondary'}`}
              style={{
                padding: '0.8rem 1.6rem',
                fontSize: '0.95rem',
                borderColor: copied ? 'var(--accent-emerald)' : undefined,
                background: copied ? 'linear-gradient(135deg, var(--accent-emerald), #059669)' : undefined,
                color: copied ? '#031a10' : undefined
              }}
            >
              {copied ? (
                <>
                  <Check size={18} />
                  <span>Adresse copiée dans le presse-papier !</span>
                </>
              ) : (
                <>
                  <Copy size={18} />
                  <span>Copier mon adresse e-mail</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${email}`}
              className="btn btn-primary"
              style={{ padding: '0.8rem 1.6rem', fontSize: '0.95rem' }}
            >
              <Send size={18} />
              <span>Ouvrir dans le client mail</span>
            </a>
          </div>

          {/* Social Links */}
          <div
            style={{
              borderTop: '1px solid var(--border-subtle)',
              paddingTop: '1.75rem',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '1.25rem'
            }}
          >
            <a
              href={PORTFOLIO_CONFIG.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              style={{ padding: '0.6rem 1rem', fontSize: '0.9rem' }}
            >
              <GithubIcon size={18} style={{ color: 'var(--accent-cyan)' }} />
              <span>GitHub</span>
            </a>

            <a
              href={PORTFOLIO_CONFIG.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              style={{ padding: '0.6rem 1rem', fontSize: '0.9rem' }}
            >
              <LinkedinIcon size={18} style={{ color: 'var(--accent-violet)' }} />
              <span>LinkedIn</span>
            </a>

            <a
              href={PORTFOLIO_CONFIG.socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              style={{ padding: '0.6rem 1rem', fontSize: '0.9rem' }}
            >
              <TwitterIcon size={18} style={{ color: 'var(--accent-cyan)' }} />
              <span>Twitter / X</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
