# Project Discovery: Dynamic GitHub-Synced Developer Portfolio

## 1. Project Overview
The goal of this project is to build an impressive, high-performance, and visually captivating modern developer portfolio web application. The portfolio will automatically sync with the user's GitHub account, ensuring that any new repository or updated project is instantly reflected in the portfolio showcase without requiring manual website updates. It is designed to create a strong "WOW" factor for technical recruiters, hiring managers, and prospective collaborators.

---

## 2. Problem Statement
* **Problem**: Software developers constantly create new projects, libraries, and tools on GitHub. Updating a static portfolio manually each time a project is created or updated is tedious, leading to outdated portfolios that fail to showcase the developer's latest work.
* **Who experiences the problem**: The developer (owner of the portfolio) and external reviewers (recruiters, clients, hiring managers) who may see an incomplete picture of the developer's skillset.
* **Current way the problem is solved**: Manual updates of HTML/JSON files, hardcoded project cards, or outdated static templates.
* **Limitations of current solution**: High friction to update, prone to being forgotten, lack of live repository metrics (stars, forks, languages, recent commits).
* **Why it matters**: A recruiter or client evaluating candidates looks for proof of recent activity, clean presentation, modern UI/UX design capabilities, and dynamic technical craftsmanship.

---

## 3. Target Users & Stakeholders
* **Primary Audience**:
  * **Technical Recruiters & Hiring Managers**: Looking for rapid assessment of skills, code quality, GitHub activity, and deployed demos.
  * **Potential Clients / Collaborators**: Seeking freelance or contract talent, evaluating design sense and technical versatility.
  * **Peer Developers / Community**: Exploring open-source projects, stars, and contributions.
* **Owner (Portfolio Creator)**:
  * Desires a zero-maintenance showcase where pushing a repository to GitHub automatically updates the live portfolio.

---

## 4. User Needs
* **Recruiters/Clients**:
  * Immediately understand the developer's identity, specialization, and top featured projects.
  * Ability to filter projects by technology (React, Python, TypeScript, etc.), sort by stars/recency, and search by keywords.
  * Quick access to live demo URLs, GitHub repository links, and README summaries.
  * Frictionless contact options (email, LinkedIn, Twitter/X, schedule a call).
* **Owner/Developer**:
  * Automatic synchronization with public GitHub repositories.
  * Ability to pin/feature specific projects or highlight key case studies.
  * Custom metadata overlays (custom thumbnail/banner, live demo links, custom tags) complementing raw GitHub API data.

---

## 5. Core Value Proposition
- **Developer**: Kalifa LeChemin (`@kalifa4y`)
- **Profession**: Développeur Web et Mobile
- **Location**: Bamako, Mali
- **Contact**: `kalifa4y@gmail.com`
- **Core Objective**: Automatically showcase all public repositories from GitHub in a high-impact, dynamic portfolio with zero manual redeployment required.
* **Exceptional Visuals & Interaction**: Sleek modern design featuring curated typography (*Darker Grotesque* for titles, *Google Sans Flex* for body), crisp *Lucide Icons* (zero unstyled emojis), subtle micro-animations, glassmorphism, and responsive layout.
* **Unified Developer Identity**: Combines GitHub activity, repository metrics, skills matrix, bio, and contact channels into an engaging single-page or multi-section web application.

---

## 6. Primary Objective
Deliver a production-ready, auto-updating developer portfolio web application that presents all GitHub projects dynamically, provides an unforgettable "WOW" visual experience for recruiters, and operates with near-zero ongoing maintenance.

---

## 7. Measurable Success Criteria
* **Sync Latency & Accuracy**: 100% of public GitHub repos correctly retrieved with accurate stars, topics, languages, and descriptions.
* **Performance & Core Web Vitals**: Lighthouse score >= 90 across Performance, Accessibility, Best Practices, and SEO.
* **Aesthetic Quality**: Seamless responsive layout across mobile, tablet, and desktop; strict adherence to typography rules (*Darker Grotesque* + *Google Sans Flex*) and iconography (*Lucide Icons*).
* **Time to Showcase**: When configured with a GitHub username, the portfolio instantly renders the full dynamic showcase.

---

## 8. Project Scope

### In Scope (MVP)
* **GitHub Integration**: Direct dynamic fetching of public repositories via GitHub REST/GraphQL API with caching/fallback mechanism to handle rate limits.
* **Hero & About Section**: Dynamic intro with developer avatar, bio, quick stats (total repos, stars, commits/contributions), and social links.
* **Project Showcase**:
  * Dynamic grid/cards of GitHub repositories.
  * Search by keyword and filter by programming language / topic.
  * Display of stars, forks, primary language badge, last updated timestamp, repo link, and live demo link (via repo homepage field).
  * Modal / Expanded view or direct links for project details.
* **Skills & Technologies Section**: Visual breakdown of top languages and technologies automatically derived from GitHub repository stats combined with configured core competencies.
* **Contact Section**: Direct contact methods (copy email, mailto, social links).
* **Visual & Typographic System**: Integration of *Darker Grotesque* (Google Fonts) for headings, *Google Sans Flex* (Google Fonts) for body/UI, and *Lucide Icons* library.

### Out of Scope (Initial Phase)
* Backend database requiring user logins/CMS for the owner (GitHub itself acts as the headless CMS).
* Automated blog engine (can be added in future iterations if desired).

### Future Possibilities
* GitHub Contribution Graph heat map integration.
* Pinned/Featured project custom order overrides via configuration file or GitHub topic tags (e.g. `portfolio-featured`).
* Dark/Light mode theme switcher.

---

## 9. MVP Definition
1. Responsive Single Page Application (SPA) with smooth section navigation.
2. Dynamic GitHub API integration fetching repositories, profile data, and commit/star statistics.
3. Interactive repository filtering and search bar.
4. Strict styling system with Darker Grotesque headers, Google Sans Flex body, and Lucide icons.
5. Error boundary and rate-limit handling (graceful fallback/caching).

---

## 10. Assumptions
* [CONFIRMED] The user wants projects automatically populated from their GitHub profile.
* [CONFIRMED] Headings must use *Darker Grotesque*, body text *Google Sans Flex*, and icons from *Lucide*.
* [CONFIRMED] Design must be visually stunning ("waouh"), modern, and tailored to impress recruiters.
* [ASSUMPTION] GitHub public API (unauthenticated up to 60 req/hr per IP, or client-side caching / personal access token option) is sufficient for fetching public repos.
* [UNKNOWN] The user's specific GitHub username (we will provide a dynamic configuration setting / input and prompt the user).

---

## 11. Constraints & Technical Boundaries
* Must run in modern web browsers with responsive mobile-friendly layouts.
* Must not depend on obsolete libraries; use modern web standards and high-performance UI libraries.
* Must handle unauthenticated GitHub API rate limiting gracefully with client-side local caching (`localStorage` / memory cache).

---

## 12. Risk Register
| Risk | Probability | Impact | Mitigation |
| :--- | :--- | :--- | :--- |
| GitHub API Rate Limit (60 req/hr unauthenticated) | Medium | Medium | Implement smart client-side caching (`localStorage` with TTL) and optional PAT support. |
| Incomplete GitHub repo descriptions/topics | Medium | Low | Provide sensible fallback UI when repository descriptions or demo URLs are missing in GitHub. |
| Font availability for Google Sans Flex | Low | Low | Load Google Fonts with robust fallback stack (`Google Sans Flex, Google Sans, Inter, sans-serif`). |

---

## 13. Open Questions
1. **GitHub Username**: What is your GitHub username so we can default the portfolio to your live profile? (Can also be set dynamically in an app settings / config file).
2. **Featured Projects / Focus**: Do you have specific repositories you want highlighted at the top, or should it automatically rank by most recently updated / highest stars?
3. **Contact Links**: What social profiles or email address would you like to feature in the Contact section (e.g. LinkedIn, Twitter/X, Email, Discord)?

---

## 14. Key Decisions
* **Decision 1**: Headless data architecture powered by GitHub API (no heavy SQL database needed, maximum automation).
* **Decision 2**: Typography set to `Darker Grotesque` (headings) and `Google Sans Flex` (body), with `Lucide` icons exclusively.
* **Decision 3**: High-end interactive UI with responsive layouts, glassmorphism cards, and smooth micro-interactions.

---

## 15. Discovery Completeness
* **Status**: **READY**
* **Next Lifecycle Phase**: `02 - requirements-engineering`
