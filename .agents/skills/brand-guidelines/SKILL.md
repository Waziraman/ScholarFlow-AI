---
name: brand-guidelines
description: >-
  Defines the official visual identity, colour palette, typography hierarchy,
  spacing rhythm, and editorial voice for CSC Scholarship Agent ("Eyes on China
  Scholarships"). Activate whenever styling components, writing copy, or
  reviewing visual consistency.
---

# Brand Guidelines — CSC Scholarship Agent (Eyes on China Scholarships)

## 1. Visual Concept
Inspired by **NASA’s Eyes on the Solar System**, CSC Scholarship Agent frames Chinese Government Scholarship preparation as an interactive academic observatory—mapping Chinese universities, CSC Type A/B tracks, eligibility rules, and faculty labs with calm spatial clarity.

## 2. Colour Palette

| Role | Token | Hex / Value | Usage |
| :--- | :--- | :--- | :--- |
| Primary Canvas | `--color-space` | `#02050E` | Deep-space observatory background |
| Secondary Band | `--color-observatory` | `#060C1B` | Alternating section surfaces & kinetic ticker |
| HUD Glass Panel | `--hud-surface` | `rgba(6, 13, 28, 0.78)` | Floating controls, telemetry drawers, cards |
| Primary Text | `--color-starlight` | `#F8FAFC` | Headlines and high-emphasis labels |
| Secondary Text | `--color-silver` | `#CBD5E1` | Body copy and descriptions |
| Muted Metadata | `--color-muted` | `#94A3B8` | Captions, indices, secondary hints |
| Primary Accent | `--color-cyan` | `#38BDF8` | Active orbitals, interactive CTAs, focus rings |
| Academic Gold | `--color-gold` | `#F5C451` | CSC scholarship highlights, human approval gates |
| Verified Emerald | `--color-emerald` | `#34D399` | Completed eligibility and dossier checks |

## 3. Typography
- **Display Font:** `Space Grotesk` (`500`, `600`, `700`) — tight tracking (`-0.025em`), geometric precision for headings and section titles.
- **Body Font:** `Inter` (`400`, `500`, `600`) — high legibility, maximum line measure `62ch`–`65ch`.
- **Monospace Font:** `JetBrains Mono` (`400`, `500`, `600`) — CSC agency codes (`10003`, `10335`), stage indices (`01`–`05`), orbital labels, and telemetry readouts.

### Type Scale
- **Display H1 / Hero:** `clamp(1.75rem, 3.2vw, 2.75rem)` (and crisp HUD titles in the full-viewport 3D orrery)
- **Section H2:** `clamp(1.75rem, 2.9vw, 2.55rem)`, `line-height: 1.12`
- **Card H3:** `1.125rem`–`1.25rem`, `line-height: 1.3`
- **Body:** `0.875rem`–`1rem`, `line-height: 1.65`–`1.7`
- **Eyebrow / Telemetry Tag:** `10px`–`11px`, uppercase, `letter-spacing: 0.14em`

## 4. Spacing & Layout Rhythm
- **Container:** `max-w-7xl` (`1280px`) with `px-4 sm:px-6 lg:px-8`.
- **Section Vertical Padding:** `py-20 sm:py-24 lg:py-28`.
- **Border Radius:** `24px`–`28px` for primary shells/CTAs, `16px` for cards/HUD panels, `9999px` for pills and controls.
- **Borders:** Subtle `1px` architectural hairlines (`rgba(148, 163, 184, 0.16)`), elevated to `rgba(56, 189, 248, 0.45)` on active states.

## 5. Brand Voice & Copy Rules
- **Tone:** Calm, scholarly, encouraging, and transparent—like a knowledgeable graduate advisor, never hype-driven SaaS marketing.
- **Clarity First:** Short, concrete sentences explaining what the applicant can inspect, verify, or prepare.
- **Strict Honesty:**
  - Never promise guaranteed CSC admission, funding, or professor replies.
  - Emphasize **human-in-the-loop approval**—nothing is emailed or submitted automatically.
  - Clearly label all sample university records, professor cards, pricing concepts, and student perspectives as illustrative demonstration content.
