# Deployment Plan & CI/CD Specification: Dynamic GitHub-Synced Developer Portfolio

## 1. Deployment Overview
* **Target Environment**: Static Edge CDN (Vercel, Netlify, Cloudflare Pages, or GitHub Pages)
* **Build Artifact**: Optimized static bundle (`dist/`) created via `npm run build`
* **Automation**: GitHub Actions CI/CD pipeline defined in `.github/workflows/deploy.yml`

---

## 2. CI/CD Pipeline Steps
1. **Trigger**: Push on `main` branch or manual trigger via `workflow_dispatch`.
2. **Setup**: Ubuntu container with Node.js 20 & dependency caching.
3. **Automated Testing**: `npx vitest run` (blocks deployment if any test fails).
4. **Production Build**: `npm run build` (`tsc && vite build`).
5. **Artifact Packaging**: Compress and upload `dist/` directory.
6. **Zero-Downtime Deployment**: Atomic switch to GitHub Pages / Edge CDN.

---

## 3. Rollback Procedure
* **Git Rollback**: Revert `main` commit via `git revert <commit-sha>` and push to trigger automated redeployment of the previous working state.
* **Instant Platform Rollback**: On Vercel / Netlify / Cloudflare Pages, click "Rollback to previous deployment" to restore the previous release instantly (under 10 seconds).

---

## 4. Phase 14 Completion Gate
* **Status**: **PASS**
* **Next Lifecycle Phase**: `15 — production-verification`
