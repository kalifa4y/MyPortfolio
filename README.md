<div align="center">

# Portfolio Développeur — Kalifa Kansaye

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Tests-Vitest%20Passed-10b981?logo=vitest&logoColor=white)](https://vitest.dev/)
[![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub%20Pages-2088FF?logo=githubactions&logoColor=white)](https://github.com/kalifa4y/MyPortfolio)
[![Design](https://img.shields.io/badge/Theme-Cyber%20Emerald-10b981)]()

**Application web moderne, réactive et haut de gamme avec synchronisation GitHub en temps réel.**

[Explorer le Portfolio](#-fonctionnalités-clés) • [Installation & Lancement](#-installation--démarrage-rapide) • [Architecture](#-architecture--structure-du-projet) • [Déploiement](#-déploiement-continu-cicd)

</div>

---

## 🌟 Présentation

Ce portfolio est conçu pour mettre en valeur les compétences et réalisations de **Kalifa Kansaye**, Développeur Web & Mobile basé à Bamako (Mali). Il intègre une synchronisation dynamique avec l'API publique de GitHub afin d'indexer et d'afficher instantanément tous les nouveaux dépôts sans nécessiter de recompilation manuelle.

---

## 🚀 Fonctionnalités Clés

- **Synchronisation GitHub en Direct** :
  - Connexion dynamique à l'API GitHub REST v3 (`/users/kalifa4y` et `/users/kalifa4y/repos`).
  - Détection automatique des dépôts, étoiles, forks, langages et dates de mise à jour.
  - Système de cache `LocalStorage` avec TTL (15 minutes) pour optimiser les performances et prévenir les limites de taux.

- **Recherche & Filtrage Instantanés** :
  - Barre de recherche instantanée par nom, mot-clé ou description.
  - Filtres par langage de programmation (TypeScript, Python, HTML, CSS...).
  - Tri par date de mise à jour, popularité (étoiles, forks) ou ordre alphabétique.

- **Design System & Moteur Multi-Thèmes** :
  - Palette par défaut : **Cyber Emerald** *(Vert Émeraude, Jade & Obsidienne)*.
  - Sélecteur de palettes interactif en direct (*Sunset Gold, Electric Violet, Azure Space*).
  - Typographie soignée : **Darker Grotesque** (Titres) et **Google Sans Flex** (Corps).
  - Iconographie **100% Lucide Icons** (`lucide-react`) — Aucun emoji générique.
  - Effets visuels fluides : Arrière-plan de particules canvas interactif, glassmorphism et confettis lors de la copie d'e-mail.

- **Qualité & Fiabilité Industrielle** :
  - 100% typé avec **TypeScript**.
  - Suite de tests unitaires automatisés avec **Vitest** (9/9 tests validés).
  - Pipeline CI/CD GitHub Actions pour un déploiement automatique sur **GitHub Pages**.

---

## 📁 Architecture & Structure du Projet

```text
Portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml            # Pipeline CI/CD GitHub Pages
├── docs/                         # Cycle de vie complet du projet (16 phases)
├── src/
│   ├── components/
│   │   ├── common/               # Composants partagés & icônes SVG
│   │   ├── contact/              # Section Contact avec copie e-mail & confettis
│   │   ├── hero/                 # Section d'en-tête, bio et statistiques live
│   │   ├── layout/               # Navbar, Footer et Canvas de particules
│   │   ├── projects/             # Grille de projets, filtres et cartes
│   │   └── skills/               # Matrice des compétences et répartition langages
│   ├── config/
│   │   ├── portfolioConfig.ts    # Métadonnées et identité du développeur
│   │   └── fallbackData.ts       # Données de secours résilientes
│   ├── hooks/
│   │   ├── useGitHubData.ts      # Hook React de synchronisation GitHub
│   │   └── useScrollSpy.ts       # Observer de défilement pour la Navbar
│   ├── services/
│   │   ├── cacheManager.ts       # Gestionnaire de cache LocalStorage avec TTL
│   │   └── githubApi.ts          # Client API GitHub REST v3
│   ├── styles/
│   │   ├── animations.css        # Keyframes et animations d'interface
│   │   ├── main.css              # Styles globaux, boutons et cartes
│   │   ├── typography.css        # Règles typographiques
│   │   └── variables.css         # Tokens de design et palettes de couleurs
│   ├── test/                     # Suites de tests automatisés (Vitest)
│   ├── App.tsx                   # Composant racine
│   └── main.tsx                  # Point d'entrée de l'application
├── index.html                    # Document HTML principal & métadonnées SEO
├── package.json                  # Dépendances et scripts npm
├── tsconfig.json                 # Configuration TypeScript
└── vite.config.ts                # Configuration Vite
```

---

## 💻 Installation & Démarrage Rapide

### Prérequis
- [Node.js](https://nodejs.org/) (version 18 ou supérieure)
- [Git](https://git-scm.com/)

### 1. Cloner le Dépôt
```bash
git clone https://github.com/kalifa4y/MyPortfolio.git
cd MyPortfolio
```

### 2. Installer les Dépendances
```bash
npm install
```

### 3. Lancer en Mode Développement
```bash
npm run dev
```
L'application sera accessible sur `http://localhost:3000`.

### 4. Lancer les Tests Automatisés
```bash
npx vitest run
```

### 5. Compiler pour la Production
```bash
npm run build
```

---

## 🚀 Déploiement Continu (CI/CD)

Le projet inclut un workflow GitHub Actions (`.github/workflows/deploy.yml`) configuré pour déployer automatiquement le site sur **GitHub Pages** à chaque `git push` sur la branche `main`.

Pour activer le déploiement sur votre dépôt :
1. Allez dans les **Settings** de votre dépôt GitHub `kalifa4y/MyPortfolio`.
2. Rendez-vous dans la section **Pages** (dans le menu de gauche).
3. Sous **Build and deployment > Source**, sélectionnez **GitHub Actions**.
4. Poussez vos modifications sur la branche `main` : le workflow s'exécute et déploie le portfolio en ligne !

---

## 📬 Contact & Liens

- **Auteur** : Kalifa Kansaye
- **GitHub** : [@kalifa4y](https://github.com/kalifa4y)
- **E-mail** : [kalifa4y@gmail.com](mailto:kalifa4y@gmail.com)
- **Localisation** : Bamako, Mali

---

<div align="center">
  <sub>Conçu et développé avec passion par Kalifa Kansaye.</sub>
</div>
