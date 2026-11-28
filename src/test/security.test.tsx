/// <reference types="vite/client" />
import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import indexHtml from '../../index.html?raw';
import { render, cleanup } from '@testing-library/react';
import { getSafeHttpUrl, getSafeUrlForHosts } from '../services/repoFilters';
import { CacheManager, isValidCachePayload } from '../services/cacheManager';
import { GitHubApi } from '../services/githubApi';
import { FALLBACK_USER_PROFILE, FALLBACK_REPOSITORIES } from '../config/fallbackData';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { HeroSection } from '../components/hero/HeroSection';
import { ProjectCard } from '../components/projects/ProjectCard';
import { ContactSection } from '../components/contact/ContactSection';
import { Footer } from '../components/layout/Footer';

describe('Security Hardening Suite', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  describe('URL Sanitization & Host Allowlisting (Anti-XSS / Open Redirect)', () => {
    it('blocks dangerous schemes, control chars, protocol-relative URLs, and non-public hosts', () => {
      const dangerousInputs = [
        'javascript:alert(1)',
        'JaVaScRiPt:alert(document.cookie)',
        'vbscript:msgbox(1)',
        'data:text/html,<script>alert(1)</script>',
        '\u0000javascript:alert(1)',
        'https://example.com/\nX-Injected: true',
        '//evil.com/phish',
        'ftp://files.example.com/archive.zip',
        'http://localhost/admin',
        ''
      ];

      for (const raw of dangerousInputs) {
        expect(getSafeHttpUrl(raw)).toBeNull();
      }

      expect(getSafeHttpUrl('demo.kalifa4y.dev/app')).toBe('https://demo.kalifa4y.dev/app');
      expect(getSafeHttpUrl('https://example.com/path?a=1')).toBe('https://example.com/path?a=1');
    });

    it('enforces HTTPS and strict hostname allowlist via getSafeUrlForHosts', () => {
      expect(
        getSafeUrlForHosts('https://github.com/kalifa4y', ['github.com'])
      ).toBe('https://github.com/kalifa4y');
      expect(
        getSafeUrlForHosts('https://avatars.githubusercontent.com/u/163609519?v=4', [
          'avatars.githubusercontent.com'
        ])
      ).toBe('https://avatars.githubusercontent.com/u/163609519?v=4');

      expect(getSafeUrlForHosts('http://github.com/kalifa4y', ['github.com'])).toBeNull();
      expect(getSafeUrlForHosts('https://evil.com/github.com', ['github.com'])).toBeNull();
      expect(
        getSafeUrlForHosts('https://github.com.evil.com/user', ['github.com'])
      ).toBeNull();
    });
  });

  describe('LocalStorage Schema Validation & Cache Poisoning Defense', () => {
    it('rejects poisoned, malformed, or __proto__ payloads and deletes them from localStorage', () => {
      const poisonedPayloads = [
        'null',
        '[]',
        JSON.stringify({ timestamp: 'NaN', username: 'kalifa4y', profile: { login: 'kalifa4y' }, repos: [] }),
        JSON.stringify({
          timestamp: Date.now() + 3_600_000,
          username: 'kalifa4y',
          profile: { login: 'kalifa4y' },
          repos: []
        }),
        JSON.stringify({ timestamp: Date.now(), username: 'kalifa4y', profile: {}, repos: [] }),
        JSON.stringify({
          timestamp: Date.now(),
          username: 'kalifa4y',
          profile: { login: 'kalifa4y' },
          repos: 'not-an-array'
        }),
        JSON.stringify({
          timestamp: Date.now(),
          username: 'kalifa4y',
          profile: { login: 'kalifa4y' },
          repos: [{ id: 'bad', name: 'x', html_url: 'https://github.com/x' }]
        }),
        `{"__proto__":{"polluted":true},"timestamp":${Date.now()},"username":"kalifa4y","profile":{"login":"kalifa4y"},"repos":[]}`
      ];

      for (const payload of poisonedPayloads) {
        const key = 'portfolio_gh_cache_kalifa4y';
        localStorage.setItem(key, payload);
        expect(CacheManager.get('kalifa4y', 15)).toBeNull();
        expect(localStorage.getItem(key)).toBeNull();
      }

      expect(isValidCachePayload({ timestamp: Date.now(), username: 'a', profile: { login: 'a' }, repos: [] })).toBe(
        true
      );
    });
  });

  describe('Untrusted GitHub API Response Validation', () => {
    it('falls back safely when API returns malformed non-array repos payload', async () => {
      vi.spyOn(globalThis, 'fetch').mockImplementation((url: RequestInfo | URL) => {
        if (url.toString().includes('/repos')) {
          return Promise.resolve({
            ok: true,
            status: 200,
            json: () => Promise.resolve({ message: 'unexpected object' })
          } as Response);
        }
        return Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve(FALLBACK_USER_PROFILE)
        } as Response);
      });

      const result = await GitHubApi.fetchPortfolioData('kalifa4y', true);
      expect(result.isFallback).toBe(true);
      expect(result.fallbackReason).toBeTruthy();
    });

    it('sanitizes malicious avatar_url, html_url, and homepage values from API payload', async () => {
      const untrustedProfile = {
        ...FALLBACK_USER_PROFILE,
        avatar_url: 'javascript:alert(1)',
        html_url: 'https://evil.com/phish'
      };
      const untrustedRepos = [
        {
          ...FALLBACK_REPOSITORIES[0],
          id: 701,
          html_url: 'javascript:alert(2)',
          homepage: 'https://safe-demo.example.com'
        },
        {
          ...FALLBACK_REPOSITORIES[1],
          id: 702,
          name: 'BlockedHomepageRepo',
          html_url: 'https://github.com/kalifa4y/BlockedHomepageRepo',
          homepage: 'javascript:alert(3)'
        }
      ];

      vi.spyOn(globalThis, 'fetch').mockImplementation((url: RequestInfo | URL) => {
        if (url.toString().includes('/repos')) {
          return Promise.resolve({
            ok: true,
            status: 200,
            json: () => Promise.resolve(untrustedRepos)
          } as Response);
        }
        return Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve(untrustedProfile)
        } as Response);
      });

      const result = await GitHubApi.fetchPortfolioData('kalifa4y', true);
      expect(result.isFallback).toBe(false);
      expect(result.profile.avatar_url).toBe(FALLBACK_USER_PROFILE.avatar_url);
      expect(result.profile.html_url).toBe(PORTFOLIO_CONFIG.socialLinks.github);
      expect(result.repos[0].html_url).toBe(PORTFOLIO_CONFIG.socialLinks.github);
      expect(result.repos[0].homepage).toBe('https://safe-demo.example.com/');
      expect(result.repos.find((r) => r.name === 'BlockedHomepageRepo')).toBeUndefined();
    });
  });

  describe('HTML Security Policy & External Link Hardening', () => {
    it('defines strict CSP and Referrer-Policy in index.html without unsafe-eval or inline executable scripts', () => {
      const html = indexHtml;

      const cspMatch = html.match(
        /<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i
      );
      expect(cspMatch).not.toBeNull();
      const csp = cspMatch![1];

      expect(csp).toContain("default-src 'self'");
      expect(csp).toContain("script-src 'self'");
      expect(csp).toContain("https://opengraph.githubassets.com");
      expect(csp).toContain("object-src 'none'");
      expect(csp).toContain("base-uri 'self'");
      expect(csp).toContain("form-action 'none'");
      expect(csp).not.toContain("'unsafe-eval'");

      const scriptDirective = csp
        .split(';')
        .map((part: string) => part.trim())
        .find((part: string) => part.startsWith('script-src'));
      expect(scriptDirective).toBeDefined();
      expect(scriptDirective).not.toContain("'unsafe-inline'");

      expect(html).toMatch(/<meta\s+name=["']referrer["']\s+content=["']strict-origin-when-cross-origin["']/i);

      const scriptTags = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
      for (const [, attrs, body] of scriptTags) {
        const isJsonLd = /type=["']application\/ld\+json["']/i.test(attrs);
        const hasSrc = /\bsrc=/i.test(attrs);
        if (!isJsonLd && !hasSrc) {
          expect(body.trim()).toBe('');
        }
      }

      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      expect(titleMatch).not.toBeNull();
      expect(titleMatch![1]).toContain('kalifa_dev');
      expect(titleMatch![1]).not.toContain('Kalifa LeChemin');
      expect(html).toContain('https://kalifadev.netlify.app/');
      expect(html).not.toContain('kalifa4y.github.io');
      expect(html).toContain('Cascadia+Code');
      expect(html).toContain('Cal+Sans');
      expect(html).toContain('Google+Sans+Flex');
    });

    it('adds rel="noopener noreferrer" to 100% of rendered target="_blank" links', () => {
      const { container } = render(
        <>
          <HeroSection
            profile={FALLBACK_USER_PROFILE}
            totalStars={1}
            totalForks={0}
            reposCount={8}
          />
          <ProjectCard
            repo={{ ...FALLBACK_REPOSITORIES[0], homepage: 'https://demo.example.com' }}
          />
          <ContactSection />
          <Footer />
        </>
      );

      const blankLinks = Array.from(container.querySelectorAll('a[target="_blank"]'));
      expect(blankLinks.length).toBeGreaterThanOrEqual(6);

      for (const link of blankLinks) {
        const relTokens = (link.getAttribute('rel') || '').toLowerCase().split(/\s+/);
        expect(relTokens).toContain('noopener');
        expect(relTokens).toContain('noreferrer');
      }
    });
  });
});
