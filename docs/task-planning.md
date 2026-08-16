# Task Planning & Implementation Plan: Dynamic GitHub-Synced Developer Portfolio

## 1. Objective
Build and deploy a visually captivating, ultra-modern developer portfolio web application that automatically synchronizes with the developer's GitHub repositories, displays rich repo stats and metadata, supports live searching/filtering, follows strict typography (`Darker Grotesque` for headings, `Google Sans Flex` for body) and iconography (`Lucide Icons`), and wows technical recruiters and clients.

---

## 2. Current State vs. Desired End State
* **Current State**: Initialized repository with discovery, requirements, and technical research documentation in `docs/`.
* **Desired End State**: Fully functional, responsive, and tested single-page web app with live GitHub sync, local caching, fluid particle/ambient background, interactive project cards, filter/search controls, skills breakdown, contact drawer/section, and accessibility compliance.

---

## 3. Execution Phases & Task Breakdown

### Phase 1: Project Scaffolding & Design System Foundation
* **T-001 — Initialize Vite + React + TypeScript App Structure**
  * Setup `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`.
  * Install dependencies: `react`, `react-dom`, `lucide-react`, `canvas-confetti` (for interactive delight).
  * Configure Google Fonts for `Darker Grotesque` and `Google Sans Flex` in `index.html`.
* **T-002 — Design System & CSS Token Architecture**
  * Create `src/styles/variables.css` with HSL color tokens (dark theme, glassmorphic translucency, neon/cyan/violet accents, glow filters).
  * Create `src/styles/typography.css` enforcing `Darker Grotesque` for all titles (`h1`-`h6`, hero captions) and `Google Sans Flex` for body and UI elements.
  * Create `src/styles/animations.css` for smooth transitions, shimmer loaders, tilt effects, and floating elements.

### Phase 2: Core Data Services & GitHub Synchronization
* **T-003 — GitHub API Service & Caching Layer**
  * Implement `src/services/githubApi.ts` for fetching profile and repository data with `localStorage` cache (15-min TTL) and error boundaries.
  * Implement fallback mock dataset in `src/config/fallbackData.ts` for rate limits and initial preview.
  * Define TypeScript contracts in `src/types/github.ts`.
* **T-004 — State Management & Custom Hooks**
  * Implement `src/hooks/useGitHubData.ts` for handling fetch state, caching, manual reload/refresh, and search/tag filters.
  * Implement `src/hooks/useActiveSection.ts` for scroll-spy navigation.

### Phase 3: High-Impact UI Components
* **T-005 — Interactive Background & Navigation Bar**
  * Implement ambient canvas particle effect / glowing mesh backdrop.
  * Implement glassmorphism header with logo, navigation anchors, live GitHub status badge, and "Sync / Refresh" button.
* **T-006 — Hero & About Section**
  * Modern developer intro with avatar, dynamic bio, key metrics counters (repos, stars, contributions), and call-to-action buttons with Lucide icons.
* **T-007 — Projects Showcase & Interactive Filter Engine**
  * Search input with debounce and instant highlighting.
  * Language & tag filter chips with active indicators.
  * Project cards featuring repository title, description, language color dot, stargazers, forks, live demo link, GitHub link, and updated timestamp.
* **T-008 — Skills & Technologies Matrix**
  * Dynamic visual grid of programming languages and frameworks derived from repositories and configured proficiencies.
* **T-009 — Contact & Footer Section**
  * Quick-copy email button with toast feedback, direct social links (GitHub, LinkedIn, Email, etc.), and copyright footer.

### Phase 4: Verification & Polish
* **T-010 — Responsive Design & Accessibility Audit**
  * Test across mobile, tablet, and widescreen desktop breakpoints.
  * Validate WCAG contrast, ARIA labels on all Lucide icon buttons, and keyboard navigation.
* **T-011 — Performance, Build & Production Verification**
  * Run `npm run build` / typecheck, verify zero lint errors, and test live browser preview.

---

## 4. Dependencies & Execution Graph
```mermaid
graph TD
    T001[T-001 Project Scaffolding] --> T002[T-002 Design System & CSS]
    T001 --> T003[T-003 GitHub API & Cache]
    T003 --> T004[T-004 Custom Hooks]
    T002 --> T005[T-005 Background & Nav]
    T002 --> T006[T-006 Hero & About]
    T004 --> T007[T-007 Projects Showcase]
    T004 --> T008[T-008 Skills Matrix]
    T005 & T006 & T007 & T008 --> T009[T-009 Contact & Footer]
    T009 --> T010[T-010 a11y & Responsiveness]
    T010 --> T011[T-011 Build & Verification]
```

---

## 5. Planning Status
* **Status**: **PASS / READY**
* **Next Lifecycle Phase**: `06 — system-architecture`
