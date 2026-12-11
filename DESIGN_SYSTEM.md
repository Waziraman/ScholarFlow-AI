# Design System — Atlas of Opportunity

Visual identity specification for **CSC Scholarship Agent** ("Your journey to China. One intelligent workspace.").

---

## 1. Visual Concept

**Atlas of Opportunity** frames international graduate scholarship preparation as precision academic navigation: connecting global students, Chinese universities, CSC program tracks, faculty supervisors, and application milestones on a calm, luminous cartographic interface.

---

## 2. Color System

### Surface & Canvas Tokens
| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--bg-obsidian` | `#03050C` | Primary deep canvas background |
| `--bg-midnight` | `#060B18` | Atmospheric gradient core & section bands |
| `--surface-elevated` | `#0A1122` | Primary interactive cards & dashboard frame |
| `--surface-inset` | `#0E172D` | Nested panels, tabs, and code/email previews |
| `--border-hairline` | `rgba(148, 163, 184, 0.12)` | Default architectural card borders |
| `--border-active` | `rgba(56, 189, 248, 0.38)` | Active tab, selected card, and focus borders |

### Typography & Foreground Tokens
| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--text-ivory` | `#F8FAFC` | Primary headlines and key labels (contrast > 17:1 on `#03050C`) |
| `--text-silver` | `#CBD5E1` | Body copy and descriptions (contrast > 12:1 on `#03050C`) |
| `--text-muted` | `#94A3B8` | Captions, metadata, and secondary hints (contrast > 7:1 on `#03050C`) |

### Strategic Accent Tokens
| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--accent-cyan` | `#38BDF8` | Glacier cyan — orbital paths, active links, discovery highlights |
| `--accent-electric` | `#3B82F6` | Electric blue — primary CTA gradient anchor & interactive controls |
| `--accent-violet` | `#8B5CF6` | Restrained violet — subtle deep-space nebula depth & AI reasoning tags |
| `--accent-gold` | `#F5C451` | Warm academic gold — scholarship merit badges, milestone completions, human approval gate |
| `--accent-emerald` | `#34D399` | Verified eligibility & checklist pass states |

---

## 3. Typography

- **Display Font:** `Space Grotesk` (weights `500`, `600`, `700`) — tight tracking (`-0.03em`), confident geometric warmth.
- **Body Font:** `Inter` (weights `400`, `500`, `600`) — clean optical balance for long-form clarity (`max-width: 65ch`).
- **Monospace Font:** `JetBrains Mono` (weights `400`, `500`) — stage indices (`01`–`06`), CSC Type A/B tags, GPA/IELTS metrics, and status indicators.

### Fluid Type Scale
- **Hero H1:** `clamp(2.05rem, 4.05vw, 3.6rem)`, `line-height: 1.06`, `letter-spacing: -0.03em`
- **Section H2:** `clamp(1.65rem, 2.75vw, 2.45rem)`, `line-height: 1.14`, `letter-spacing: -0.025em`
- **Card H3:** `clamp(1.125rem, 1.35vw, 1.25rem)`, `line-height: 1.3`
- **Body Lead:** `15px`–`17px`, `line-height: 1.68`
- **Body Base:** `0.875rem`–`1rem`, `line-height: 1.6`
- **Eyebrow / Mono Tag:** `0.75rem`, `letter-spacing: 0.12em`, uppercase

---

## 4. Layout & Spacing Rules

- **Container Max Width:** `1240px` (`max-w-7xl`) with `px-4 sm:px-6 lg:px-8`.
- **Section Rhythm:** `py-16 sm:py-20 lg:py-24` alternating subtle hairline dividers and atmospheric glow shifts.
- **Border Radius Hierarchy:**
  - Dashboard shell: `20px`
  - Feature / Preview cards: `14px`
  - Inner tiles / badges: `10px`
  - Primary / Secondary buttons: `9999px` (pill) or `12px` for compact workspace controls.

---

## 5. Motion Language

- **Easing Curves:**
  - Primary reveal: `cubic-bezier(0.16, 1, 0.3, 1)` (`duration: 0.55s–0.7s`)
  - Interactive spring: `{ type: "spring", stiffness: 360, damping: 32 }`
- **Animation Hierarchy:**
  1. *Ambient Celestial Field:* Slow orbital rotation (`60s`–`110s` linear), subtle constellation twinkle, fine grid perspective — strictly low opacity (`<= 0.35`).
  2. *Hero Focal Entrance:* Staggered headline reveal + gentle elevation of the workspace preview.
  3. *Scroll Reveals:* Triggered once (`viewport={{ once: true, amount: 0.18 }}`) with short `18px` vertical travel.
  4. *Interactive Micro-Transitions:* `layoutId` active tab underline/pill, workflow stage connector pulse, button hover sheen, and accordion height transitions.
- **Reduced Motion:** Root wrapped in `<MotionConfig reducedMotion="user">` plus CSS `@media (prefers-reduced-motion: reduce)` halting keyframe loops.
