# API Design: Dynamic GitHub-Synced Developer Portfolio

## 1. API Overview & Integration Boundaries
The application consumes the public **GitHub REST API v3 / v4** to dynamically retrieve user profiles and repository collections. The client API layer transforms, enriches, caches, and provides structured data to React components.

---

## 2. External GitHub Endpoints Consumed

### 2.1 Get User Profile
* **Endpoint**: `GET https://api.github.com/users/{username}`
* **Headers**: `Accept: application/vnd.github.v3+json`
* **Response Contract (Mapped Subset)**:
```json
{
  "login": "octocat",
  "name": "The Octocat",
  "avatar_url": "https://avatars.githubusercontent.com/u/583231",
  "html_url": "https://github.com/octocat",
  "bio": "Building the future of software.",
  "location": "San Francisco, CA",
  "blog": "https://octocat.dev",
  "public_repos": 8,
  "followers": 12400,
  "following": 9
}
```

### 2.2 Get User Repositories
* **Endpoint**: `GET https://api.github.com/users/{username}/repos?sort=updated&per_page=100&type=owner`
* **Headers**: `Accept: application/vnd.github.v3+json`
* **Query Parameters**:
  * `sort`: `updated` (or `pushed`)
  * `per_page`: `100`
  * `direction`: `desc`
* **Response Contract (Mapped Subset)**:
```json
[
  {
    "id": 1296269,
    "name": "Hello-World",
    "description": "My first repository on GitHub!",
    "html_url": "https://github.com/octocat/Hello-World",
    "homepage": "https://octocat.github.io/hello-world",
    "stargazers_count": 2150,
    "forks_count": 1890,
    "language": "TypeScript",
    "topics": ["web-app", "portfolio", "react"],
    "updated_at": "2026-08-10T12:00:00Z",
    "pushed_at": "2026-08-10T12:00:00Z",
    "fork": false,
    "archived": false
  }
]
```

---

## 3. Internal Client API Service Contract (`src/services/githubApi.ts`)

```typescript
export interface GitHubApiResult<T> {
  data: T;
  source: 'network' | 'cache' | 'fallback';
  rateLimitRemaining?: number;
  rateLimitReset?: Date;
  error?: string | null;
}

export interface IGitHubService {
  getUserProfile(username: string): Promise<GitHubApiResult<GitHubUserProfile>>;
  getUserRepos(username: string, options?: RepoFilterOptions): Promise<GitHubApiResult<GitHubRepo[]>>;
  clearCache(username: string): void;
}
```

---

## 4. Error Handling & Rate Limiting Strategy
* **HTTP 403 Forbidden / Rate Limit Exceeded**:
  * Inspect `X-RateLimit-Remaining` and `X-RateLimit-Reset`.
  * Return fallback dataset with status `source: 'fallback'`.
  * Display a subtle non-blocking status banner informing the user of the rate limit and showing cached/fallback projects.
* **HTTP 404 User Not Found**:
  * Return informative error message allowing user to re-enter a valid GitHub username in developer settings.
* **Network Failure / Offline**:
  * Return `localStorage` cache if available, else curated fallback mock.

---

## 5. API Design Status
* **Status**: **PASS / READY**
* **Next Lifecycle Phase**: `09 — ui-ux-design`
