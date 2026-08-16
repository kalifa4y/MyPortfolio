# Technical Research: Dynamic GitHub-Synced Developer Portfolio

## 1. Research Objectives
* Evaluate the optimal frontend stack and build tooling for a high-performance, visually spectacular portfolio.
* Investigate GitHub REST API endpoints, schemas, rate limits, and client-side caching strategies.
* Research font loading and rendering for **Darker Grotesque** and **Google Sans Flex**.
* Evaluate component architecture, animation strategies, and UI libraries that achieve the requested "WOW" aesthetic with Lucide Icons.

---

## 2. Technology Evaluations & Comparisons

### 2.1 Core Framework & Build Tooling
| Candidate | Fit for Dynamic Portfolio | Build / Bundle Size | Developer Experience | Deployment Simplicity | Recommendation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **React + Vite + TypeScript** | Excellent | Very Lightweight (< 60kb initial gzipped) | Instant HMR, typed GitHub API models, modular components | Static SPA (Deployable anywhere: GitHub Pages, Vercel, Netlify) | **Recommended (High Confidence)** |
| **Next.js (App Router)** | Good | Moderate (SSR overhead) | High | Requires Node/Edge server or SSG export | Alternative (overkill for purely client-side dynamic GitHub sync) |
| **Vanilla HTML/CSS/JS** | Moderate | Minimal | Harder to maintain complex reactive filtering & state | Static SPA | Viable, but React offers better component modularity for Lucide & UI states |

* **Decision**: **React 18/19 + Vite + TypeScript** provides maximum flexibility, type safety for GitHub API payloads, instant client-side reactivity, and seamless integration with `lucide-react`.

---

### 2.2 GitHub REST API Integration & Rate Limiting
* **Endpoint 1: User Profile**: `GET https://api.github.com/users/{username}`
  * Returns: `avatar_url`, `name`, `bio`, `public_repos`, `followers`, `following`, `location`, `blog`, `twitter_username`, `created_at`.
* **Endpoint 2: Repositories**: `GET https://api.github.com/users/{username}/repos?sort=updated&per_page=100&type=owner`
  * Returns array of repos with: `name`, `description`, `html_url`, `homepage` (live demo), `stargazers_count`, `forks_count`, `language`, `topics`, `updated_at`, `pushed_at`, `fork`, `archived`.
* **Rate Limits**:
  * Unauthenticated client requests: 60 requests/hour per client IP.
  * Mitigation Strategy:
    1. Multi-tier cache: In-memory state + `localStorage` cache with 15-minute TTL.
    2. Header inspection: Monitor `x-ratelimit-remaining` and `x-ratelimit-reset`.
    3. Fallback snapshot: Bundle a default showcase dataset so that even if the API is blocked or offline, the UI renders gracefully with an informative status banner.
    4. Optional Personal Access Token (PAT) input in developer settings for heavy testing.

---

### 2.3 Typography & Font Loading Architecture
* **Darker Grotesque**: Available on Google Fonts. Designed by Fábio Duarte Martins. Features ultra-modern tight letterforms and strong display personality (weights: 400, 500, 600, 700, 800, 900). Ideal for bold hero statements and section titles.
* **Google Sans Flex / Google Sans / Plus Jakarta Sans**: Clean geometric sans-serif for UI, paragraphs, stats, and metadata with high legibility.
* **Loading Strategy**: High-priority Google Fonts `<link rel="preconnect">` and `<link rel="stylesheet">` with `font-display: swap` to prevent FOIT (Flash of Invisible Text).

---

### 2.4 Iconography & Visual Design System
* **Icon Library**: `lucide-react` (clean, tree-shakeable SVG icons, consistent 2px stroke width, zero emoji dependencies).
* **Visual Effects System**:
  * Glassmorphism with `backdrop-filter: blur(16px)` and subtle glowing translucent borders (`rgba(255, 255, 255, 0.08)` to `rgba(99, 102, 241, 0.2)`).
  * Ambient background lighting with subtle radial mesh gradients and animated floating canvas particles.
  * Interactive project cards with 3D tilt/hover effects, language color dots matching GitHub standard palette, and quick-access action pills.
  * Magnetic button effects and smooth animated counter transitions for stats.

---

## 3. Technical Risks & Mitigation
| Risk | Probability | Impact | Mitigation |
| :--- | :--- | :--- | :--- |
| GitHub API unauthenticated 403 Rate Limit | Medium | Medium | Implement `localStorage` cache (15 min TTL) + graceful fallback data mock. |
| CORS or Network latency | Low | Low | GitHub API allows CORS for public GET endpoints globally. |
| Missing metadata on repositories (e.g. no description or no topics) | High | Low | Dynamic fallback tags (derived from primary language) and placeholder descriptions. |

---

## 4. Technical Recommendations Summary
1. **Frontend Core**: React 18/19 + TypeScript + Vite.
2. **Icons**: `lucide-react` exclusively.
3. **Styling & Design System**: Custom modern CSS design system with CSS custom properties (variables), Darker Grotesque + Google Sans Flex typography tokens, glassmorphism, responsive grid layouts.
4. **Data Sync**: Direct GitHub REST API client with local storage caching and automatic sync on visit.

---

## 5. Research Status
* **Status**: **PASS / READY**
* **Next Lifecycle Phase**: `04 — repository-research`
