import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup, within } from '@testing-library/react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/hero/HeroSection';
import { ProjectCard } from '../components/projects/ProjectCard';
import { ProjectsSection } from '../components/projects/ProjectsSection';
import { ExperienceSection } from '../components/experience/ExperienceSection';
import { ContactSection } from '../components/contact/ContactSection';
import { App } from '../App';
import { FALLBACK_USER_PROFILE, FALLBACK_REPOSITORIES } from '../config/fallbackData';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { GitHubApi } from '../services/githubApi';
import { GitHubRepo } from '../types/github';

const makeRepo = (overrides: Partial<GitHubRepo> = {}): GitHubRepo => ({
  ...FALLBACK_REPOSITORIES[0],
  ...overrides
});

describe('UI Components & Integration', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();

    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn()
      }))
    );

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });

  afterEach(() => {
    cleanup();
  });

  describe('Navbar', () => {
    it('renders pure typographic "kalifa_dev" wordmark without square SVG logo or theme switcher', () => {
      const { container } = render(
        <Navbar
          username="kalifa4y"
          onRefresh={vi.fn()}
          isLoading={false}
          isFallback={false}
          isError={false}
          errorMessage={null}
          lastSynced={new Date()}
        />
      );

      const brand = container.querySelector('.navbar-brand');
      expect(brand).not.toBeNull();
      expect(brand).toHaveTextContent('kalifa_dev');
      expect(brand?.querySelector('svg')).toBeNull();

      expect(screen.getByRole('link', { name: 'Parcours' })).toHaveAttribute('href', '#parcours');
      expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
      expect(document.querySelector('form')).not.toBeInTheDocument();
      expect(
        screen.queryByRole('button', { name: /Changer la palette de couleurs/i })
      ).not.toBeInTheDocument();
      expect(screen.queryByText(/GitHub : @/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/Kalifa Dev/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/KALIFA/)).not.toBeInTheDocument();
    });

    it('shows "Aperçu local" when isFallback is true and "Hors-ligne" when isError is true', () => {
      const { rerender } = render(
        <Navbar
          username="kalifa4y"
          onRefresh={vi.fn()}
          isLoading={false}
          isFallback={true}
          isError={false}
          errorMessage={null}
          lastSynced={new Date()}
        />
      );

      expect(screen.getByText('Aperçu local')).toBeInTheDocument();

      rerender(
        <Navbar
          username="kalifa4y"
          onRefresh={vi.fn()}
          isLoading={false}
          isFallback={false}
          isError={true}
          errorMessage="Erreur réseau"
          lastSynced={null}
        />
      );

      expect(screen.getByText('Hors-ligne')).toBeInTheDocument();
    });

    it('toggles mobile menu aria-expanded and closes on Escape', () => {
      render(
        <Navbar
          username="kalifa4y"
          onRefresh={vi.fn()}
          isLoading={false}
          isFallback={false}
          isError={false}
          errorMessage={null}
          lastSynced={null}
        />
      );

      const toggleBtn = screen.getByRole('button', { name: 'Ouvrir le menu' });
      expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');

      fireEvent.click(toggleBtn);
      expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');
      expect(screen.getByRole('navigation', { name: 'Navigation mobile' })).toBeInTheDocument();

      fireEvent.keyDown(document, { key: 'Escape' });
      expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
      expect(screen.queryByRole('navigation', { name: 'Navigation mobile' })).not.toBeInTheDocument();
    });
  });

  describe('HeroSection & Footer', () => {
    it('does NOT render name badge or availability slop in Hero, and renders giant centered "kalifa_dev" wordmark in Footer', () => {
      const { container } = render(
        <>
          <HeroSection
            profile={{ ...FALLBACK_USER_PROFILE, name: 'External GitHub Name' }}
            totalStars={1}
            totalForks={0}
            reposCount={8}
          />
          <Footer />
        </>
      );

      expect(screen.queryByText(/Disponible pour de nouveaux projets/i)).not.toBeInTheDocument();
      expect(screen.queryByText('External GitHub Name')).not.toBeInTheDocument();
      const hero = container.querySelector('#accueil') as HTMLElement;
      expect(hero).not.toBeNull();
      expect(hero.textContent).not.toContain('KALIFA');
      expect(within(hero).getByRole('link', { name: /^Projets$/i })).toHaveAttribute('href', '#projets');
      expect(within(hero).getByRole('link', { name: /@kalifa4y/i })).toHaveAttribute(
        'href',
        PORTFOLIO_CONFIG.socialLinks.github
      );
      expect(within(hero).getByRole('link', { name: /^Contact$/i })).toHaveAttribute('href', '#contact');

      const footer = container.querySelector('.site-footer');
      expect(footer).not.toBeNull();
      expect(footer?.querySelector('.brand-wordmark-giant')).toHaveTextContent('kalifa_dev');
      expect(footer?.querySelector('.footer-nav')).not.toBeNull();
      const footerLinks = Array.from(footer?.querySelectorAll('a[target="_blank"]') ?? []);
      expect(footerLinks.length).toBeGreaterThanOrEqual(2);
      for (const link of footerLinks) {
        expect(link.getAttribute('rel')).toContain('noopener');
        expect(link.getAttribute('rel')).toContain('noreferrer');
      }
    });
  });

  describe('ProjectCard & Carousel', () => {
    it('renders "Visiter" link with normalized https:// when homepage is bare domain', () => {
      const repo = makeRepo({ name: 'DemoApp', homepage: 'monprojet.netlify.app' });
      render(<ProjectCard repo={repo} />);

      const visitLink = screen.getByRole('link', { name: /Ouvrir la démo de DemoApp/i });
      expect(visitLink).toHaveAttribute('href', 'https://monprojet.netlify.app/');
      expect(visitLink).toHaveTextContent('Visiter');
    });

    it('does NOT render "Visiter" link when homepage uses javascript: scheme', () => {
      const repo = makeRepo({ name: 'UnsafeApp', homepage: 'javascript:alert(1)' });
      render(<ProjectCard repo={repo} />);

      expect(screen.queryByRole('link', { name: /Ouvrir la démo/i })).not.toBeInTheDocument();
      expect(screen.queryByText('Visiter')).not.toBeInTheDocument();
    });

    it('renames projet-zou to "Kansaye Froid Services" and supports hover-scrub, arrow click, and bar select', () => {
      const repo = makeRepo({
        name: 'projet-zou',
        homepage: 'https://kansayefroids.netlify.app'
      });
      const { container } = render(<ProjectCard repo={repo} />);

      expect(screen.getByRole('heading', { name: 'Kansaye Froid Services' })).toBeInTheDocument();

      const track = container.querySelector('.project-carousel-track') as HTMLElement;
      const carousel = container.querySelector('.project-carousel') as HTMLElement;
      expect(track.style.transform).toBe('translateX(-0%)');

      vi.spyOn(carousel, 'getBoundingClientRect').mockReturnValue({
        left: 0,
        top: 0,
        right: 300,
        bottom: 200,
        width: 300,
        height: 200,
        x: 0,
        y: 0,
        toJSON: () => ({})
      });

      // Scrubbing across left -> center -> right shifts 0% -> -100% -> -200%
      fireEvent.mouseMove(carousel, { clientX: 150 });
      expect(track.style.transform).toBe('translateX(-100%)');

      fireEvent.mouseMove(carousel, { clientX: 270 });
      expect(track.style.transform).toBe('translateX(-200%)');

      // Leaving without manual click resets smoothly to slide 0
      fireEvent.mouseLeave(carousel);
      expect(track.style.transform).toBe('translateX(-0%)');

      // Manual arrow and segmented bar click
      const nextBtn = screen.getByRole('button', { name: 'Capture suivante' });
      fireEvent.click(nextBtn);
      expect(track.style.transform).toBe('translateX(-100%)');

      const thirdBar = screen.getByRole('button', { name: "Afficher l'aperçu 3" });
      fireEvent.click(thirdBar);
      expect(track.style.transform).toBe('translateX(-200%)');

      const firstBar = screen.getByRole('button', { name: "Afficher l'aperçu 1" });
      fireEvent.click(firstBar);
      expect(track.style.transform).toBe('translateX(-0%)');
    });
  });

  describe('ProjectsSection search bar', () => {
    it('renders search icon inside .projects-search-wrap alongside #project-search', () => {
      const { container } = render(
        <ProjectsSection
          repos={FALLBACK_REPOSITORIES.slice(0, 2)}
          languages={[]}
          searchQuery=""
          onSearchChange={vi.fn()}
          selectedLanguage="all"
          onLanguageSelect={vi.fn()}
          sortBy="updated"
          onSortChange={vi.fn()}
          isLoading={false}
        />
      );

      const wrap = container.querySelector('.projects-search-wrap');
      expect(wrap).not.toBeNull();
      expect(wrap?.querySelector('.projects-search-icon')).not.toBeNull();
      expect(wrap?.querySelector('#project-search')).not.toBeNull();
    });
  });

  describe('ExperienceSection (Parcours)', () => {
    it('renders Oshun Web Studio experience, IAM Bamako education, and highlights', () => {
      render(<ExperienceSection />);

      expect(screen.getByRole('heading', { name: 'Parcours' })).toBeInTheDocument();
      expect(screen.getByText('Oshun Web Studio - Bamako, Mali')).toBeInTheDocument();
      expect(screen.getByText('Licence Informatique de Gestion')).toBeInTheDocument();
      expect(screen.getByText(/Institut Africain de Management \(IAM\)/i)).toBeInTheDocument();
    });
  });

  describe('ContactSection', () => {
    it('renders email, Écrire, GitHub @kalifa4y, and TikTok links without LinkedIn or Twitter/X', () => {
      render(<ContactSection />);

      expect(screen.getByText(PORTFOLIO_CONFIG.email)).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /Écrire/i })).toHaveAttribute(
        'href',
        PORTFOLIO_CONFIG.socialLinks.email
      );
      expect(screen.getByRole('link', { name: /@kalifa4y/i })).toHaveAttribute(
        'href',
        PORTFOLIO_CONFIG.socialLinks.github
      );
      const tiktokLink = screen.getByRole('link', { name: /TikTok/i });
      expect(tiktokLink).toHaveAttribute('href', PORTFOLIO_CONFIG.socialLinks.tiktok);
      expect(tiktokLink).toHaveAttribute('rel', 'noopener noreferrer');

      expect(screen.queryByText(/LinkedIn/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/Twitter/i)).not.toBeInTheDocument();
    });

    it('copies email to clipboard and displays "Copié"', async () => {
      const writeTextMock = vi.fn().mockResolvedValue(undefined);
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: writeTextMock }
      });

      render(<ContactSection />);

      const copyButton = screen.getByRole('button', { name: /Copier/i });
      fireEvent.click(copyButton);

      await waitFor(() => {
        expect(writeTextMock).toHaveBeenCalledWith(PORTFOLIO_CONFIG.email);
        expect(screen.getByText('Copié')).toBeInTheDocument();
      });
    });
  });

  describe('App integration', () => {
    it('keeps Hero repo count at 3 while Projects grid filters down to 1 Python repo', async () => {
      const mockRepos: GitHubRepo[] = [
        makeRepo({
          id: 101,
          name: 'ts-alpha',
          homepage: 'https://alpha.example.com',
          language: 'TypeScript',
          stargazers_count: 4,
          forks_count: 1
        }),
        makeRepo({
          id: 102,
          name: 'ts-beta',
          homepage: 'https://beta.example.com',
          language: 'TypeScript',
          stargazers_count: 2,
          forks_count: 0
        }),
        makeRepo({
          id: 103,
          name: 'py-gamma',
          homepage: 'https://gamma.example.com',
          language: 'Python',
          stargazers_count: 6,
          forks_count: 2
        })
      ];

      vi.spyOn(GitHubApi, 'fetchPortfolioData').mockResolvedValue({
        profile: { ...FALLBACK_USER_PROFILE, public_repos: 3 },
        repos: mockRepos,
        languages: [
          { language: 'TypeScript', count: 2, percentage: 67, color: '#3178c6' },
          { language: 'Python', count: 1, percentage: 33, color: '#3572A5' }
        ],
        totalStars: 12,
        totalForks: 3,
        isFallback: false,
        fallbackReason: null,
        lastSynced: new Date()
      });

      render(<App />);

      await waitFor(() => {
        expect(screen.getByText('ts-alpha')).toBeInTheDocument();
      });

      const heroStatCard = screen.getByText('Dépôts').parentElement!;
      expect(heroStatCard).toHaveTextContent('3');
      expect(screen.getByText('ts-alpha')).toBeInTheDocument();
      expect(screen.getByText('ts-beta')).toBeInTheDocument();
      expect(screen.getByText('py-gamma')).toBeInTheDocument();

      const pythonFilterBtn = screen.getByRole('button', { name: /Python/i });
      fireEvent.click(pythonFilterBtn);

      expect(screen.getByText('py-gamma')).toBeInTheDocument();
      expect(screen.queryByText('ts-alpha')).not.toBeInTheDocument();
      expect(screen.queryByText('ts-beta')).not.toBeInTheDocument();

      expect(heroStatCard).toHaveTextContent('3');
    });
  });
});
