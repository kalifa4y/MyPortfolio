# kalifa_dev

Portfolio développeur web et mobile - Oshun Web Studio, Bamako (Mali).

Site en ligne : [kalifadev.netlify.app](https://kalifadev.netlify.app/)

[![React](https://img.shields.io/badge/React-18.3.1-070C18?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-070C18?style=flat-square&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.4-070C18?style=flat-square&logo=vite&logoColor=646CFF)](https://vite.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-4.1-DC2626?style=flat-square&logo=vitest&logoColor=FFFFFF)](https://vitest.dev/)
[![Netlify](https://img.shields.io/badge/Deploy-Netlify-050507?style=flat-square&logo=netlify&logoColor=00C7B7)](https://kalifadev.netlify.app/)

---

## Aperçu

Application web statique React et TypeScript synchronisée avec l'API REST v3 de GitHub (`@kalifa4y`). Elle met en avant 8 réalisations déployées en production avec aperçus locaux au format WebP, une section Parcours issue du CV, une matrice de compétences techniques, un repli hors-ligne fiable et un durcissement sécurité côté client.

---

## Projets en ligne

| Projet | Langage principal | Description | Démo en ligne |
| :--- | :--- | :--- | :--- |
| `OshunWebStudio` | HTML | Site vitrine de l'agence Oshun Web Studio | [oshunwebstudio.netlify.app](https://oshunwebstudio.netlify.app/) |
| `Malice` | TypeScript | Boutique e-commerce Maison Alice | [maisonalice.netlify.app](https://maisonalice.netlify.app/) |
| `FereWari` | TypeScript | Suivi de ventes et flux commerciaux | [ferewari.netlify.app](https://ferewari.netlify.app) |
| `PostBoy` | TypeScript | Planification et suivi de campagnes | [pbplan.vercel.app](https://pbplan.vercel.app) |
| `Donkai` | TypeScript | Application web interactive | [donkai.vercel.app](https://donkai.vercel.app/) |
| `NekaWari` | TypeScript | Gestion de budget personnel et familial | [nekawari.netlify.app](https://nekawari.netlify.app) |
| `Kansaye Froid Services` (`projet-zou`) | CSS | Vitrine climatisation et froid industriel | [kansayefroids.netlify.app](https://kansayefroids.netlify.app) |
| `Learn Symfony` | PHP | Plateforme pédagogique Symfony 7 | [learnsymfony.netlify.app](https://learnsymfony.netlify.app/) |

---

## Architecture

### Flux de données

```mermaid
flowchart LR
    UI["React UI"] --> Hook["useGitHubData"]
    Hook --> Cache["CacheManager (LocalStorage 15 min)"]
    Cache -->|Expiré ou absent| Api["GitHubApi (REST v3 + curateLiveRepos)"]
    Cache -->|Frais| UI
    Api -->|Succès| Cache
    Api -->|Erreur réseau / Rate limit| Fallback["Snapshot local (8 projets live)"]
    Fallback --> UI
```

### Structure du dépôt

```text
MyPortfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml            # CI GitHub Actions (audit, tests, build)
├── public/
│   ├── .well-known/
│   │   └── security.txt          # Contact sécurité conforme RFC 9116
│   ├── screenshots/              # 24 captures WebP locales (3 vues par projet)
│   ├── robots.txt                # Directives d'indexation
│   └── sitemap.xml               # Plan de site XML
├── src/
│   ├── components/
│   │   ├── common/               # BrandLogo, Icons (GithubIcon, TikTokIcon)
│   │   ├── contact/              # ContactSection (copie e-mail, mailto, GitHub, TikTok)
│   │   ├── experience/           # ExperienceSection (Parcours professionnel, formation, distinctions)
│   │   ├── hero/                 # HeroSection (présentation, stats GitHub)
│   │   ├── layout/               # Navbar, Footer géant centré, AmbientBackground
│   │   ├── projects/             # ProjectsSection, filtres et ProjectCard avec carrousel
│   │   └── skills/               # SkillsSection (catégories CV et répartition des langages)
│   ├── config/
│   │   ├── fallbackData.ts       # Jeu de données hors-ligne des 8 projets live
│   │   ├── portfolioConfig.ts    # Paramètres, curation, compétences et parcours
│   │   └── projectPreviews.ts    # Correspondance des captures WebP locales
│   ├── hooks/
│   │   ├── useGitHubData.ts      # Synchronisation GitHub avec AbortController et TTL
│   │   └── useScrollSpy.ts       # Suivi de section active pour la barre de navigation
│   ├── services/
│   │   ├── cacheManager.ts       # Cache LocalStorage validé par schéma
│   │   ├── githubApi.ts          # Client REST v3 sécurisé et filtré
│   │   ├── languageColors.ts     # Couleurs associées aux langages GitHub
│   │   └── repoFilters.ts        # Filtrage, tri, statistiques et validation d'URL
│   ├── styles/
│   │   ├── animations.css        # Transitions et animations CSS
│   │   ├── main.css              # Feuille principale, grille projets, carrousel et footer
│   │   ├── typography.css        # Hiérarchie typographique
│   │   └── variables.css         # Tokens de couleur et polices
│   ├── test/
│   │   ├── cacheManager.test.ts  # Tests unitaires du cache LocalStorage
│   │   ├── components.test.tsx   # Tests d'intégration UI et carrousel
│   │   ├── githubApi.test.ts     # Tests de résilience et curation API GitHub
│   │   ├── portfolioLogic.test.ts# Tests de filtrage, tri et statistiques
│   │   └── security.test.tsx     # Suite de tests sécurité (XSS, CSP, JSON, liens)
│   ├── types/
│   │   └── github.ts             # Types TypeScript GitHub et état applicatif
│   ├── App.tsx                   # Point d'assemblage des sections
│   └── main.tsx                  # Montage React DOM
├── index.html                    # Document HTML, CSP, OpenGraph et JSON-LD
├── netlify.toml                  # Configuration de build et en-têtes HTTP Netlify
├── package.json                  # Dépendances et scripts npm
├── tsconfig.json                 # Configuration TypeScript stricte
└── vite.config.ts                # Configuration Vite et en-têtes preview
```

---

## Design system

### Palette 60 / 30 / 10

| Rôle | Proportion | Token / Valeur | Usage |
| :--- | :--- | :--- | :--- |
| Fond principal | 60 % | `#050507` (`--bg-primary`) | Arrière-plan global et base de contraste |
| Surfaces secondaires | 30 % | `#070C18` (`--bg-secondary`) | Cartes verre, barres d'outils, pied de page |
| Accent | 10 % | `#DC2626` / `#EF4444` (`--accent-primary`, `--accent-primary-soft`) | Actions principales, états actifs et repères visuels |
| Texte principal | - | `#FFFFFF` (`--text-primary`) | Titres, contenu et libellés haute lisibilité |

### Typographie

| Rôle | Police | Usage |
| :--- | :--- | :--- |
| Logo | `Cascadia Code` | Mot-symbole `kalifa_dev` dans la navigation et le footer géant centré |
| Titres | `Cal Sans` | Titres de sections et en-têtes |
| Interface & texte | `Google Sans Flex` | Corps de texte, filtres, cartes et navigation |

---

## Sécurité et qualité

- **Content Security Policy (CSP) & Referrer** : balises `<meta http-equiv="Content-Security-Policy">` et `<meta name="referrer" content="strict-origin-when-cross-origin">` dans [index.html](index.html), sans `unsafe-eval` ni scripts exécutables en ligne.
- **En-têtes HTTP Netlify & preview** : `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` et `X-Frame-Options: DENY` configurés dans [netlify.toml](netlify.toml) pour la production et dans [vite.config.ts](vite.config.ts) pour la prévisualisation locale.
- **Protection du cache `LocalStorage`** : validation stricte du schéma et rejet de `__proto__` dans [src/services/cacheManager.ts](src/services/cacheManager.ts), avec suppression automatique des entrées invalides.
- **Assainissement des URL et hôtes autorisés** : blocage des schémas dangereux (`javascript:`, `vbscript:`, `data:`), caractères de contrôle et URL protocol-relative via `getSafeHttpUrl` et `getSafeUrlForHosts` dans [src/services/repoFilters.ts](src/services/repoFilters.ts).
- **Divulgation responsable** : politique et contact publiés dans [public/.well-known/security.txt](public/.well-known/security.txt) selon RFC 9116.
- **Couverture de tests automatisés** : 5 suites Vitest totalisant 38 tests unitaires, sécurité et composants UI, dont [src/test/security.test.tsx](src/test/security.test.tsx).

---

## Démarrage local

### Prérequis

- [Node.js](https://nodejs.org/) version 20 ou supérieure
- [Git](https://git-scm.com/)

### Installation

```bash
git clone https://github.com/kalifa4y/MyPortfolio.git
cd MyPortfolio
npm ci
```

### Commandes disponibles

| Commande | Action |
| :--- | :--- |
| `npm run dev` | Démarre le serveur de développement Vite sur `http://localhost:3000` |
| `npm test` | Exécute les 5 suites de tests Vitest (`vitest run`) |
| `npm run build` | Vérifie les types TypeScript (`tsc`) et génère le bundle dans `dist/` |
| `npm run preview` | Sert le build de production localement avec en-têtes de sécurité |

---

## Déploiement continu (CI/CD)

Le site est déployé en continu sur Netlify à l'adresse [kalifadev.netlify.app](https://kalifadev.netlify.app/) à partir de la branche `main`, selon la configuration de [netlify.toml](netlify.toml) (`npm run build` vers `dist/`).

En parallèle, le workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) s'exécute sur chaque `push` vers `main`, chaque `pull_request` vers `main` et via `workflow_dispatch` pour valider la qualité avant mise en ligne :

1. Installation reproductible des dépendances (`npm ci`).
2. Audit de sécurité des dépendances de production (`npm audit --omit=dev`).
3. Exécution complète des tests (`npm test`).
4. Vérification TypeScript et compilation du bundle (`npm run build`).

---

## Contact

- **Identifiant** : `kalifa_dev` ([@kalifa4y](https://github.com/kalifa4y))
- **TikTok** : [@kalifa4y](https://www.tiktok.com/@kalifa4y)
- **E-mail** : [kalifa4y@gmail.com](mailto:kalifa4y@gmail.com)
- **Localisation** : Bamako, Mali
