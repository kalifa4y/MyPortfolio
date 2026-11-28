# System Architecture: Dynamic GitHub-Synced Developer Portfolio

## 1. Architecture Overview
The portfolio is designed as a high-performance, reactive Single Page Application (SPA) utilizing a Headless Data Architecture where public GitHub APIs serve as the primary content source. The architecture decouples presentation from data management through dedicated service abstractions and multi-tier client caching.

---

## 2. System Context & Component Architecture
```mermaid
graph TD
    subgraph Browser_Client [Browser Client / Client Runtime]
        UI[UI Layer: React + Lucide Icons]
        State[State Layer: React Hooks & Filters]
        Cache[Caching Layer: LocalStorage TTL Cache]
        APIClient[GitHub API Client Service]
        MockData[Curated Fallback Mock Store]
    end

    subgraph External_Services [External Cloud Services]
        GitHubAPI["GitHub REST API (api.github.com)"]
        GoogleFonts["Google Fonts CDN (Darker Grotesque & Google Sans Flex)"]
    end

    UI --> State
    State --> Cache
    Cache --> APIClient
    APIClient -->|Unauthenticated / Cached GET| GitHubAPI
    APIClient -.->|On Rate Limit / Offline| MockData
    UI -.->|Font Glyphs| GoogleFonts
```

---

## 3. Major Components & Responsibilities
1. **Presentation Layer (`src/components/`)**:
   * **Hero & About**: High-impact developer personal branding, dynamic metrics (repos, stars, contributions).
   * **Project Grid & Showcase**: Reactive cards with live indicators, language colors, star counts, demo links.
   * **Interactive Filter & Search**: Instant multi-criteria filtering by name, language, topic, and sorting.
   * **Skills Matrix**: Auto-computed tech stack frequency graph and core proficiencies.
   * **Contact & Connect**: Direct action buttons, clipboard copy with visual feedback, social links.
   * **Ambient Background**: Lightweight interactive canvas particle backdrop.
2. **State & Custom Hooks Layer (`src/hooks/`)**:
   * `useGitHubData`: Manages asynchronous fetching with `AbortController`, TTL cache validation, reload triggering, error state, and filtering/sorting logic.
   * `useScrollSpy`: Manages active section highlight in navigation bar.
3. **Data Service & Cache Manager (`src/services/`)**:
   * `githubApi.ts`: Handles requests to `api.github.com`, HTTP status handling, rate limit detection (`403`/`429`), `AbortError` propagation, and fallback switching.
   * `cacheManager.ts`: Abstraction over `window.localStorage` with timestamps and expiration policies.
   * `languageColors.ts`: Language-to-hex color mapping (`LANGUAGE_COLORS`) and `getLanguageColor` helper.
   * `repoFilters.ts`: Repository statistics (`computeRepoStats`), search/language/sort pipeline (`filterAndSortRepos`), and safe URL validation (`getSafeHttpUrl`).
4. **Configuration & Data Fallback (`src/config/`)**:
   * `portfolioConfig.ts`: Developer identity, default GitHub username, featured repo overrides, bio, social links, and theme constants.
   * `fallbackData.ts`: Offline snapshot of repositories ensuring zero-downtime display even if offline or rate-limited.

---

## 4. Communication & Data Flow
1. **Initial Load**:
   * `useGitHubData` checks `localStorage` via `CacheManager` for key `portfolio_gh_cache_{username}`.
   * If cache is fresh (< 15 mins), cached repositories and profile are immediately dispatched to UI.
   * If cache is stale or missing, `GitHubApi.fetchPortfolioData` fetches user profile and user repositories concurrently via `Promise.all`.
   * On success, cache is updated and UI transitions from loading skeleton to full showcase.
   * On network error or rate limit (`403`/`429`), fallback snapshot is loaded seamlessly with a status indicator and `fallbackReason`.
2. **User Filter / Search Interaction**:
   * Keyword input or language chip click updates state with 0ms delay.
   * Memoized filter pipeline computes visible project subset and updates repository count and language distribution in real time.

---

## 5. Architectural Principles & Quality Attributes
* **Zero Backend Overhead**: 100% client-side architecture allows free hosting on any static edge CDN (GitHub Pages, Vercel, Netlify, Cloudflare Pages).
* **Strict Visual Compliance**: Enforced typography (`Darker Grotesque` headers, `Google Sans Flex` body) and zero emoji policy (exclusively Lucide icons).
* **Resilience**: Offline and rate-limit resilient due to local cache and fallback snapshots.

---

## 6. Architecture Status
* **Status**: **PASS / READY**
* **Next Lifecycle Phase**: `07 — database-design` (Marked as SKIPPED — Headless architecture powered by GitHub API & LocalStorage cache)
