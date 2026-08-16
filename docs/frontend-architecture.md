# Frontend Architecture: Dynamic GitHub-Synced Developer Portfolio

## 1. Architecture Summary
The frontend is structured as a modular, reactive Single Page Application built with **React 18/19**, **TypeScript**, and **Vite**, styled with a custom CSS design token system and animated micro-interactions.

---

## 2. Directory & Module Boundaries
```text
src/
├── assets/                  # Brand SVG graphics, avatar fallback
├── components/
│   ├── layout/              # Navbar, Footer, AmbientCanvasBackground
│   ├── hero/                # HeroSection, ProfileBadge, QuickStatsCounter
│   ├── projects/            # ProjectGrid, ProjectCard, ProjectFilters, SearchBar
│   ├── skills/              # SkillsMatrix, LanguagePills, ProficiencyBar
│   ├── contact/             # ContactSection, EmailCopyButton, SocialLinks
│   └── common/              # GlassCard, Badge, ToastNotification, Skeleton
├── config/
│   ├── portfolioConfig.ts   # Developer personal settings & default username
│   └── fallbackData.ts      # Offline/rate-limit fallback repository data
├── hooks/
│   ├── useGitHubData.ts     # Data fetching, caching, refresh logic, search/filtering
│   └── useScrollSpy.ts      # Active section tracking for navbar
├── services/
│   ├── githubApi.ts         # GitHub REST API client
│   └── cacheManager.ts      # LocalStorage TTL cache manager
├── styles/
│   ├── variables.css        # Color palette, glass tokens, fonts, radii
│   ├── typography.css       # Darker Grotesque & Google Sans Flex classes
│   ├── animations.css       # Keyframes, glow pulses, shimmer loaders, transitions
│   └── main.css             # Base resets, container layouts, utility classes
├── types/
│   └── github.ts            # TypeScript interfaces for repos, profiles, and state
├── App.tsx                  # Root application orchestrator
└── main.tsx                 # React DOM mount entrypoint
```

---

## 3. State Management & Data Flow Architecture
```mermaid
flowchart TD
    App[App.tsx] --> useGitHubData[useGitHubData Hook]
    useGitHubData --> CacheCheck{LocalStorage Cache Valid?}
    CacheCheck -- Yes --> LoadCached[Dispatch Cached Profile & Repos]
    CacheCheck -- No --> FetchAPI[Call githubApi Service]
    FetchAPI --> APIResult{GitHub API OK?}
    APIResult -- Yes (200) --> SaveCache[Save to LocalStorage & Dispatch State]
    APIResult -- No (403/Error) --> LoadFallback[Dispatch Fallback Showcase Mock]
    
    LoadCached --> FilterPipeline[Search & Language Filter Memoization]
    SaveCache --> FilterPipeline
    LoadFallback --> FilterPipeline

    FilterPipeline --> Hero[HeroSection]
    FilterPipeline --> ProjectGrid[ProjectGrid Component]
    FilterPipeline --> Skills[SkillsMatrix Component]
```

---

## 4. Design Tokens & Styling Conventions
* **Typography Tokens**:
  * `--font-heading: 'Darker Grotesque', sans-serif;`
  * `--font-body: 'Google Sans Flex', 'Google Sans', system-ui, -apple-system, sans-serif;`
* **Color Palette (Dark Cyber-Minimalist)**:
  * `--bg-primary: #090c10;`
  * `--bg-secondary: #0f172a;`
  * `--bg-glass: rgba(15, 23, 42, 0.65);`
  * `--border-glass: rgba(255, 255, 255, 0.08);`
  * `--border-glow: rgba(56, 189, 248, 0.3);`
  * `--accent-cyan: #38bdf8;`
  * `--accent-violet: #818cf8;`
  * `--accent-emerald: #34d399;`
  * `--text-primary: #f8fafc;`
  * `--text-secondary: #94a3b8;`
  * `--text-muted: #64748b;`
* **Iconography**:
  * Exclusively `lucide-react` icons with `size={18}` or `size={20}` and `strokeWidth={2}`.

---

## 5. Frontend Architecture Status
* **Status**: **PASS / READY**
* **Next Lifecycle Phase**: `11 — implementation`
