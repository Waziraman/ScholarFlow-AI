# CSC Scholarship Agent — Landing Page & Antigravity Environment

> **"Your journey to China. One intelligent workspace."**

An interactive landing page for a scholarship research workspace. The concept checks for university funding, English-taught programs, MOI or other language-proof acceptance, and candidate eligibility before helping applicants research relevant departments and faculty, prepare a source-aware acceptance-letter inquiry, and organize applications. The page uses the **Atlas of Opportunity** visual system and clearly labels its frontend preview as demonstration data; it does not perform live research or send emails.

---

## 1. Project Architecture

```text
e:\Premium-Product-Landing\
├── .agents/
│   ├── AGENTS.md                       # 15 project-wide engineering, security & honesty rules
│   ├── mcp_config.json                 # Workspace MCP server configuration (Firecrawl + Context7 OAuth)
│   ├── hooks.json                      # Lifecycle hooks (SessionStart, PreToolUse, PostToolUse, Stop)
│   ├── hooks/
│   │   ├── session-start.mjs           # Environment & core config verification
│   │   ├── pre-tool-use.mjs            # Blocks destructive commands, Playwright, & secret exposure
│   │   ├── post-tool-use.mjs           # Validates JSON syntax, merge markers, & secret patterns
│   │   └── stop-check.mjs              # Verifies build freshness & required docs before completion
│   ├── agents/
│   │   ├── research-agent.md           # Firecrawl SaaS reference analysis
│   │   ├── design-agent.md             # Atlas of Opportunity design system specialist
│   │   ├── frontend-agent.md           # React + TypeScript + Tailwind implementation
│   │   ├── motion-agent.md             # Motion for React & orbital canvas animations
│   │   └── qa-agent.md                 # Accessibility, responsive & build QA auditor
│   └── skills/
│       ├── premium-ui-design/SKILL.md
│       ├── frontend-engineering/SKILL.md
│       ├── motion-design/SKILL.md
│       ├── responsive-design/SKILL.md
│       └── quality-assurance/SKILL.md
├── public/
│   └── favicon.svg                     # Custom orbital compass SVG brand icon
├── src/
│   ├── animations/
│   │   ├── OrbitalBackdrop.tsx         # Layered orbital rings, constellation stars, meridian grid, parallax
│   │   ├── KineticHeadline.tsx         # Staggered word/line headline reveal
│   │   └── RevealBlock.tsx             # Scroll-triggered entrance wrapper
│   ├── components/
│   │   ├── BrandMark.tsx               # Reusable SVG emblem
│   │   ├── SampleBadge.tsx             # Clear labeling for illustrative workspace data
│   │   └── SectionHeader.tsx           # Consistent eyebrow + display H2 + lead typography
│   ├── data/
│   │   └── workspaceDemo.ts            # Structured, explicitly labeled sample CSC workspace data
│   ├── hooks/
│   │   ├── usePrefersReducedMotion.ts  # Media query hook for reduced motion
│   │   └── useScrollSpy.ts             # Scroll-position active navigation tracking
│   ├── sections/
│   │   ├── Navbar.tsx                  # Sticky blur navigation + mobile drawer
│   │   ├── HeroSection.tsx             # Kinetic headline, dual CTAs & animated workspace preview
│   │   ├── ProblemSection.tsx          # 5 applicant friction points
│   │   ├── SolutionSection.tsx         # 6-pillar connected workflow
│   │   ├── ProductPreviewSection.tsx   # 6-tab interactive workspace preview
│   │   ├── HowItWorksSection.tsx       # 6-stage pipeline with human approval gate
│   │   ├── BenefitsSection.tsx         # Benefit highlights & workspace shift comparison
│   │   ├── FaqSection.tsx              # Accessible accordion FAQ
│   │   ├── FinalCtaSection.tsx         # Closing action section
│   │   └── Footer.tsx                  # Navigation, placeholders & transparency disclaimer
│   ├── styles/
│   │   └── index.css                   # Tailwind CSS v4 theme tokens & GPU keyframes
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── DESIGN_RESEARCH.md                  # Firecrawl research synthesis (Sanity, Linear, Vercel, Stripe)
├── DESIGN_SYSTEM.md                    # Atlas of Opportunity tokens & motion language
├── MCP_SETUP_REPORT.md                 # Verified CONFIGURED / CONNECTED / AUTHENTICATED / TESTED status
├── PROJECT_PLAN.md                     # Architecture & milestone plan
├── TASKS.md                            # Project checklist
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 2. Dependencies & Stack

- **React** (`^19.1.0`) & **React DOM** (`^19.1.0`)
- **TypeScript** (`^5.8.3`, strict mode)
- **Vite** (`^7.3.8`) + `@vitejs/plugin-react`
- **Tailwind CSS v4** (`^4.1.8`) + `@tailwindcss/vite`
- **Motion for React** (`motion` `^12.15.0`, imported from `motion/react`)
- **Lucide React** (`^0.511.0`)

---

## 3. MCP Installation Summary

See [MCP_SETUP_REPORT.md](./MCP_SETUP_REPORT.md) for the full breakdown:
- **Firecrawl MCP (`https://mcp.firecrawl.dev/v2/mcp`)**: Configured, **Connected**, **Authenticated** (Free plan: 916 / 1,000 monthly credits verified prior to research calls), and **Tested** in-session.
- **Context7 MCP (`https://mcp.context7.com/mcp/oauth`)**: **Configured**, **Connected**, **Authenticated**, and **Tested** via the installed Antigravity Context7 plugin (`resolve-library-id` and `query-docs` verified live against `/websites/motion_dev`).

---

## 4. Development & Production Build Instructions

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run strict TypeScript typecheck
npm run typecheck

# Build optimized production bundle
npm run build

# Preview production bundle locally
npm run preview
```

---

## 5. Verification & Remaining Limitations

- **TypeScript & Vite Build**: Verified via `npx tsc --noEmit` and `npm run build` (`vite v7.3.8`, `dist/index.html` 2.55 kB, `dist/assets/index-*.css` 46.49 kB, `dist/assets/index-*.js` 444.34 kB, built in 3.83s with zero errors).
- **Accessibility & Motion Audit**: Verified semantic HTML5 landmarks, keyboard arrow-key navigation on workspace tabs (`role="tablist"` / `tabIndex`), `aria-live` copy feedback, GPU-composited `scaleX` progress bars, `<MotionConfig reducedMotion="user">`, and `@media (prefers-reduced-motion: reduce)` fallbacks.
- **Lifecycle Hooks**: Verified JSON schema and stdin/stdout execution for `session-start.mjs`, `pre-tool-use.mjs`, `post-tool-use.mjs`, and `stop-check.mjs`.
- **Browser Testing Limitation**: Antigravity's Chrome DevTools `browser` subagent reported that Chrome remote debugging (`C:\Users\PMLS\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`) is not active on the workstation (`chrome://inspect/#remote-debugging`). Live DOM/screenshot verification can be run immediately once remote debugging is enabled in Google Chrome.
