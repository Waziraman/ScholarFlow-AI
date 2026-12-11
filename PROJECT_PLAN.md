# Project Plan — CSC Scholarship Agent

## 1. Product Summary
**CSC Scholarship Agent** is an AI-powered scholarship research and application preparation workspace helping international students discover Chinese Government Scholarship opportunities, investigate Chinese universities, verify eligibility, identify prospective supervisors, draft tailored outreach emails, organize application documents, and track progress — with explicit human review before any outreach or submission.

---

## 2. Antigravity Multi-Agent Architecture
Coordinated by the primary Antigravity agent:

| Agent | Definition | Core Responsibilities |
| :--- | :--- | :--- |
| **Research Agent** | `.agents/agents/research-agent.md` | Scrapes and analyzes Sanity.io, Linear, Vercel, and Stripe via Firecrawl MCP (`DESIGN_RESEARCH.md`). |
| **Creative Design Agent** | `.agents/agents/design-agent.md` | Defines the **Atlas of Opportunity** palette, typography, layout rhythm, and motion rules (`DESIGN_SYSTEM.md`). |
| **Frontend Development Agent** | `.agents/agents/frontend-agent.md` | Builds modular React 19 + TypeScript + Vite + Tailwind CSS v4 components and all 10 landing sections. |
| **Motion Design Agent** | `.agents/agents/motion-agent.md` | Implements `OrbitalBackdrop`, kinetic typography, scroll-triggered transitions, and interactive workflow motion. |
| **Quality Assurance Agent** | `.agents/agents/qa-agent.md` | Audits TypeScript, Vite build, browser console, interactive states, accessibility, and viewports (320px–1440px+). |

---

## 3. Application Architecture

```text
src/
├── animations/        # OrbitalBackdrop, KineticHeadline, RevealBlock, ParallaxOrb
├── assets/            # Custom SVG emblems & cartographic motifs
├── components/        # Navbar, Button, SectionHeader, SampleBadge, WorkspaceMockup
├── data/              # Clearly labeled demonstration data (scholarships, universities, professors, FAQ)
├── hooks/             # useScrollSpy, usePrefersReducedMotion
├── sections/          # All 10 landing page sections
├── styles/            # Tailwind v4 theme tokens & custom atmospheric CSS
├── App.tsx
└── main.tsx
```

---

## 4. Landing Page Sections (10-Section Flow)
1. **Premium Navigation** — Sticky blurred header, brand mark, smooth section links, mobile drawer, "Get Started" CTA.
2. **Hero** — *"Your journey to China. One intelligent workspace."* + dual CTAs + live animated workspace preview.
3. **The Problem** — *"Scholarship research shouldn't feel like a second degree."* (5 friction points with visual storytelling).
4. **The Solution** — *"Everything connected in one intelligent workflow."* (6 connected capabilities with custom icons).
5. **Interactive Product Preview** — Full interactive tabbed workspace (Scholarships, Universities, Eligibility, Professors, Email Draft, Documents & Progress) with interactive filtering/toggles and realistic sample data.
6. **How It Works** — Interactive 6-stage pipeline (`DISCOVER → VERIFY → RESEARCH → PREPARE → REVIEW → APPLY`) highlighting human-in-the-loop approval.
7. **Product Benefits** — *"Less manual searching. More organized preparation."* asymmetric benefit showcase.
8. **FAQ** — Accessible accordion answering scope, CSC tracks, human approval, and demonstration preview questions.
9. **Final CTA** — *"Your next academic opportunity starts with better preparation."* + *"Start Your Journey"* action.
10. **Footer** — Product summary, navigation, contact placeholder, privacy placeholder, and transparent demonstration disclaimer.

---

## 5. Verification Milestones
1. `npx tsc --noEmit` passes with zero errors.
2. `npm run build` succeeds cleanly.
3. Built-in/native browser visual + functional inspection passes across desktop (`1440px`, `1280px`), tablet (`768px`), and mobile (`390px`, `320px`) with zero console errors or horizontal overflow.
