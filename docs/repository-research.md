# Repository Research: Dynamic GitHub-Synced Developer Portfolio

## 1. Repository Overview
* **Repository Path**: `c:\Users\legion\Desktop\Portfolio`
* **Status**: Greenfield project initialization.
* **Existing Files**: Project specification documents inside `docs/` (`project-discovery.md`, `requirements.md`, `technical-research.md`).

---

## 2. Technology Stack & Environment
* **Platform**: Node.js / Web
* **OS**: Windows (PowerShell shell environment)
* **Target Stack**:
  * React 18+ with TypeScript
  * Vite as fast build tool / dev server
  * Lucide Icons (`lucide-react`)
  * Modern CSS Architecture with Google Fonts (`Darker Grotesque` & `Google Sans Flex` / `Google Sans`)
  * GitHub REST API client with local caching

---

## 3. Directory Layout Plan
```text
Portfolio/
├── docs/                      # Lifecycle and design documentation
│   ├── project-discovery.md
│   ├── requirements.md
│   ├── technical-research.md
│   ├── repository-research.md
│   ├── task-planning.md
│   ├── system-architecture.md
│   ├── database-design.md
│   ├── api-design.md
│   ├── ui-ux-design.md
│   └── frontend-architecture.md
├── public/                    # Static assets & favicon
├── src/
│   ├── assets/                # Logos, badges, and fallback images
│   ├── components/            # UI components (Header, Hero, ProjectCard, SkillsMatrix, etc.)
│   ├── config/                # Portfolio configuration (username, fallback data, social links)
│   ├── hooks/                 # Custom React hooks (useGitHubRepos, useScrollSpy, etc.)
│   ├── services/              # GitHub API client & localStorage cache manager
│   ├── styles/                # CSS design system (variables, typography, animations, components)
│   ├── types/                 # TypeScript interfaces (GitHubRepo, UserProfile, FilterState)
│   ├── App.tsx                # Main application component
│   └── main.tsx               # Application entry point
├── index.html                 # HTML entry with font preconnects & SEO metadata
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 4. Discovery Summary & Readiness
* **Status**: **PASS / READY**
* **Next Lifecycle Phase**: `05 — task-planning`
