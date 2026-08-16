# UI/UX Design Specification: Dynamic GitHub-Synced Developer Portfolio

## 1. Visual Theme & "WOW" Aesthetic Direction
The visual identity is designed to immediately captivate recruiters and technical collaborators with a high-end, cyberpunk/modern-minimalist dark aesthetic featuring:
* **Deep Space Gradient Canvas**: Deep slate/charcoal background (`#0a0d14` to `#111827`) with dynamic ambient glowing color orbs (cyan `#06b6d4`, electric violet `#8b5cf6`, and emerald `#10b981`).
* **Glassmorphism & Frosted Acrylics**: `backdrop-filter: blur(16px)` with layered translucent borders (`rgba(255, 255, 255, 0.08)`) and reactive hover highlights.
* **Micro-Animations & Interactive Feedback**: 3D card tilt on hover, glowing gradient outlines, pulsing live indicators, and particle ambient flow.
* **Strict Iconography Rule**: 100% **Lucide Icons** (clean vector line icons with crisp stroke definitions). Zero generic unicode emojis.

---

## 2. Typography System
* **Headings / Hero Titles / Section Headers**: **Darker Grotesque** (Weights: 600, 700, 800, 900) with tight tracking and uppercase badge accents.
* **Body / Descriptions / Stats / Navigation**: **Google Sans Flex** / **Google Sans** (Weights: 400, 500, 600) with optimal line height (1.6) and high contrast legibility.

```css
:root {
  --font-heading: 'Darker Grotesque', sans-serif;
  --font-body: 'Google Sans Flex', 'Google Sans', system-ui, -apple-system, sans-serif;
}
```

---

## 3. Information Architecture & Screen Flow

```text
[ Sticky Glass Navigation Bar: Brand | Live Status | About | Projects | Skills | Contact | Refresh Button ]
                                     ↓
[ Hero Section: Avatar with Radiant Halo | Headline (Darker Grotesque) | Dynamic Bio | Quick Stats Chips | Primary CTA ]
                                     ↓
[ Metrics Ribbon: Total Repositories | Stars Earned | Forks | Top Language | Live Sync Indicator ]
                                     ↓
[ Projects Showcase Section: Section Title | Search Bar | Language Filter Chips | Sort Dropdown ]
                                     ↓
[ Responsive Project Cards Grid: 
    - Repo Name & Live/Archived Badge
    - Description & Language Color Dot
    - Topic Chips
    - Metrics (Stars, Forks) & Last Updated
    - Direct GitHub Code Link & Live Preview Link (Lucide Icons)
]
                                     ↓
[ Skills & Technologies Matrix: Visual Proficiency & GitHub Language Distribution Radar/Pills ]
                                     ↓
[ Contact / Connect Section: Copy Email Action | Social Links (GitHub, LinkedIn, Twitter/X) | Footer ]
```

---

## 4. Component Hierarchy & Wireframes

### 4.1 Project Card Component Wireframe
```text
┌────────────────────────────────────────────────────────┐
│  [Code2 Icon] Repo-Name                   [★ 42] [⑂ 8] │
│  Description of the project explaining the solution...  │
│                                                        │
│  [● TypeScript]  [tag: react] [tag: vite] [tag: ai]    │
│                                                        │
│  Updated: 2 days ago                                   │
│  [ExternalLink Live Demo]         [Github View Code]   │
└────────────────────────────────────────────────────────┘
```

---

## 5. UI States & Edge Cases
* **Loading State**: Shimmer glass skeletons with pulsing subtle ambient gradients matching card dimensions.
* **Empty Search State**: Lucide `FolderSearch` icon with "No repositories match your filter criteria" and a "Reset Filters" action button.
* **Rate Limit / Fallback State**: Lucide `ShieldAlert` / `CloudOff` badge with clear notification "Displaying cached/showcase snapshot" and direct link to GitHub profile.

---

## 6. UI/UX Design Status
* **Status**: **PASS / READY**
* **Next Lifecycle Phase**: `10 — frontend-architecture`
