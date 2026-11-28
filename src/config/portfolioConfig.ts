import { GitHubRepo } from '../types/github';

export interface ExperienceItem {
  role: string;
  org: string;
  location: string;
  period: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  detail: string;
  school: string;
  location: string;
  period: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

const EXTRA_LIVE_PROJECTS: GitHubRepo[] = [
  {
    id: 9000001,
    node_id: 'R_kgDOK9000001',
    name: 'Learn Symfony',
    full_name: 'kalifa4y/Learn-Symfony',
    private: false,
    html_url: 'https://github.com/kalifa4y',
    description:
      'Plateforme pédagogique sur Symfony 7 : MVC, routing, Doctrine, sécurité, API REST et exercices pratiques.',
    fork: false,
    url: 'https://api.github.com/repos/kalifa4y/Learn-Symfony',
    created_at: '2025-03-01T12:00:00Z',
    updated_at: '2025-03-15T12:00:00Z',
    pushed_at: '2025-03-15T12:00:00Z',
    homepage: 'https://learnsymfony.netlify.app/',
    size: 1250,
    stargazers_count: 0,
    watchers_count: 0,
    language: 'PHP',
    forks_count: 0,
    archived: false,
    disabled: false,
    open_issues_count: 0,
    topics: ['php', 'symfony', 'doctrine', 'api-rest'],
    default_branch: 'main'
  }
];

export const PORTFOLIO_CONFIG = {
  // Real GitHub username
  defaultUsername: 'kalifa4y',

  // Developer Personal Information
  name: 'Kalifa LeChemin',
  title: 'Développeur Web & Mobile',
  bio: "Fondateur d'Oshun Web Studio à Bamako. Développeur web et mobile (React, Next.js, Django, Python).",

  // Location & Contact
  location: 'Bamako, Mali',
  email: 'kalifa4y@gmail.com',

  // Social Links
  socialLinks: {
    github: 'https://github.com/kalifa4y',
    tiktok: 'https://www.tiktok.com/@kalifa4y',
    email: 'mailto:kalifa4y@gmail.com'
  },

  // Curation Rules for Live Portfolio Showcase
  hiddenRepos: [
    'quickmail',
    'my-chatter-bot',
    'immomali',
    'zap2',
    'myportfolio',
    'ackermann',
    'jami-beaute-malienne',
    'mali-exam-access',
    'notaapp'
  ],

  repoDisplayNames: {
    'projet-zou': 'Kansaye Froid Services'
  } as Record<string, string>,

  extraLiveProjects: EXTRA_LIVE_PROJECTS,

  // Highlighted Tech Categories aligned with CV
  skills: [
    {
      category: 'Web & Frameworks',
      items: ['HTML/CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Django', 'Python', 'Symfony']
    },
    {
      category: 'Bases de données',
      items: ['PostgreSQL', 'MySQL', 'Supabase', 'Oracle']
    },
    {
      category: 'Systèmes & Outils',
      items: ['Linux', 'Windows Server', 'VMware', 'VirtualBox', 'Git & GitHub', 'Java / .NET / C++']
    }
  ] as SkillCategory[],

  // Parcours (Expérience, Formation, Distinctions & Langues)
  parcours: {
    experience: [
      {
        role: 'Fondateur & Développeur Full-Stack',
        org: 'Oshun Web Studio',
        location: 'Bamako, Mali',
        period: '2026 - Présent',
        points: [
          'Sites web et applications mobiles sur mesure',
          'Intégration de paiement en ligne (Mobile Money, cartes)',
          'Déploiement et mise en production'
        ]
      }
    ] as ExperienceItem[],
    education: [
      {
        degree: 'Licence Informatique de Gestion',
        detail: 'Option Développement, Mention Très Bien',
        school: 'Institut Africain de Management (IAM)',
        location: 'Bamako',
        period: 'Juillet 2025'
      },
      {
        degree: 'DUT Développement et Génie Logiciel',
        detail: 'Mention Bien',
        school: 'Institut Privé SMART (IPSMART)',
        location: 'Bamako',
        period: 'Octobre 2024'
      },
      {
        degree: 'Baccalauréat Sciences Économiques',
        detail: '12,22 / 20',
        school: 'Lycée Privé El Moctar',
        location: 'Sévaré',
        period: 'Juillet 2022'
      }
    ] as EducationItem[],
    highlights: [
      'Hackathon IoT (Mention Très Bien, IAM 2025)',
      '2e place nationale : Concours d’Orthographe (2022)',
      'Français · Bambara (C2) · Anglais (B1)'
    ]
  },

  // Cache Configuration
  cacheTTLMinutes: 15
};
