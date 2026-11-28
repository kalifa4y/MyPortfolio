import React, { useEffect, useRef, useState } from 'react';
import { Mail, Copy, Check, Send } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../config/portfolioConfig';
import { GithubIcon, TikTokIcon } from '../common/Icons';

function fallbackCopyText(text: string): boolean {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  let success = false;
  try {
    success = document.execCommand('copy');
  } finally {
    document.body.removeChild(textarea);
  }
  return success;
}

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const email = PORTFOLIO_CONFIG.email;

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let didCopy = false;

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(email);
        didCopy = true;
      } else {
        didCopy = fallbackCopyText(email);
      }
    } catch {
      try {
        didCopy = fallbackCopyText(email);
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy) {
      return;
    }

    setCopied(true);

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
      timeoutRef.current = null;
    }, 3000);
  };

  return (
    <section id="contact" className="section-block">
      <div className="container">
        <div className="section-header">
          <h2 className="font-heading section-title">Contact</h2>
        </div>

        <div className="glass-panel contact-card">
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '-70px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '240px',
              height: '140px',
              background: 'radial-gradient(circle, var(--accent-primary-glow) 0%, transparent 70%)',
              borderRadius: '50%',
              filter: 'blur(28px)',
              pointerEvents: 'none'
            }}
          />

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '56px',
              height: '56px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--accent-primary-glow)',
              border: '1px solid var(--border-glow)',
              color: 'var(--accent-primary)',
              marginBottom: '1.25rem'
            }}
          >
            <Mail size={26} aria-hidden="true" />
          </div>

          <h3 className="font-heading contact-email">{email}</h3>

          <div className="contact-actions">
            <button
              type="button"
              onClick={handleCopyEmail}
              className={`btn ${copied ? 'btn-primary' : 'btn-secondary'}`}
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check size={17} aria-hidden="true" />
                  <span>Copié</span>
                </>
              ) : (
                <>
                  <Copy size={17} aria-hidden="true" />
                  <span>Copier</span>
                </>
              )}
            </button>

            <a href={PORTFOLIO_CONFIG.socialLinks.email} className="btn btn-primary">
              <Send size={17} aria-hidden="true" />
              <span>Écrire</span>
            </a>

            <a
              href={PORTFOLIO_CONFIG.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <GithubIcon size={17} />
              <span>@{PORTFOLIO_CONFIG.defaultUsername}</span>
            </a>

            <a
              href={PORTFOLIO_CONFIG.socialLinks.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <TikTokIcon size={17} />
              <span>TikTok</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
