# Database Design: Dynamic GitHub-Synced Developer Portfolio

## Status
**SKIPPED — NOT APPLICABLE (HEADLESS / CLIENT-CACHED ARCHITECTURE)**

---

## 1. Rationale for Skipping Dedicated Database
The portfolio application operates on a **Headless CMS / API-driven Architecture** where the GitHub platform serves as the single source of truth for repository data, commits, and project metadata. 

Introducing an external relational (PostgreSQL/MySQL) or document (MongoDB) database would introduce unnecessary hosting costs, maintenance overhead, and latency without adding product value for a developer portfolio.

---

## 2. Client-Side Data Storage Schema (LocalStorage Cache)
Although an external server database is omitted, client-side data persistence is structured as follows:

### Cache Key: `gh_cache_v1_{username}`
```typescript
interface GitHubCachePayload {
  timestamp: number;          // Epoch timestamp when data was fetched
  ttl: number;                // Time-to-live in milliseconds (e.g. 900000 = 15 min)
  userProfile: {
    login: string;
    name: string;
    avatar_url: string;
    bio: string;
    public_repos: number;
    followers: number;
    following: number;
    html_url: string;
    blog: string;
    location: string;
  };
  repositories: Array<{
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    homepage: string | null;
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    topics: string[];
    updated_at: string;
    pushed_at: string;
    fork: boolean;
    archived: boolean;
  }>;
}
```

---

## 3. Completion State
* **State**: **PASS (SKIPPED — NOT APPLICABLE FOR SERVER DB)**
* **Next Lifecycle Phase**: `08 — api-design`
