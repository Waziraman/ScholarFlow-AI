# Project Instructions — CSC Scholarship Agent (Eyes on China Scholarships)

## Project Description
**CSC Scholarship Agent** (*Eyes on China Scholarships*) is an interactive Chinese Government Scholarship and Chinese university preparation workspace landing page. Inspired by NASA's Eyes on the Solar System, it pairs a real-time 3D interactive Chinese university & CSC track orrery with a right-to-left kinetic typography band, a 5-step guided preparation workflow, an interactive 6-module workspace preview, student perspectives, transparent tiers, FAQ, and an early-access email CTA.

## Tech Stack
- **Framework:** React 19 + TypeScript 5.8 (strict mode)
- **Bundler:** Vite 7 (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **3D & Motion:** Three.js (`three` v0.187) + Motion for React (`motion` v12)
- **Icons:** Lucide React (`lucide-react`)
- **Agentic Environment (Antigravity):**
  - MCP Servers: `.agents/mcp_config.json` (Firecrawl, Context7)
  - Sub-agents: `.agents/agents/` (`design-agent`, `frontend-agent`, `motion-agent`, `qa-agent`, `research-agent`)
  - Skills: `.agents/skills/` (including required `brand-guidelines`)
  - Hooks: `.agents/hooks.json` (`SessionStart`, `PreToolUse`, `PostToolUse`, `Stop`)

## Commands
- **Install:** `npm install`
- **Run (Dev Server):** `npm run dev`
- **Lint (TypeScript + Static Checks):** `npm run lint`
- **Typecheck Only:** `npm run typecheck`
- **Format File:** `npm run format -- <file-path>`
- **Production Build:** `npm run build`
- **Preview Build:** `npm run preview`

## Coding Conventions & Rules
1. **Never overwrite important user files without inspection.** Inspect existing files before modifying shared configurations.
2. **Never expose secrets.** Do not hardcode API keys, OAuth tokens, or private credentials in source files, `.agents/` configs, terminal output, Git commits, or documentation.
3. **Never fabricate data.** Do not invent official partnerships, guaranteed admissions, or unimplemented backend capabilities. Clearly label all preview content as illustrative sample data.
4. **Follow TypeScript standards.** Use strict TypeScript with explicit interfaces and zero unguarded `any` types.
5. **Use reusable React components.** Structure code cleanly under `src/components/`, `src/sections/`, `src/animations/`, `src/hooks/`, `src/data/`, and `src/styles/`.
6. **Follow brand guidelines.** Adhere strictly to `.agents/skills/brand-guidelines/SKILL.md` for colors, typography, spacing, and voice.
7. **Respect accessibility.** Use semantic HTML5 landmarks, native interactive controls (`<button>`, `<a>`), ARIA attributes, keyboard navigation, `:focus-visible` rings, and WCAG-compliant contrast.
8. **Optimize animations.** Use Three.js and `motion/react` with GPU-composited properties (`transform`, `opacity`), pause off-screen loops, dispose WebGL resources, and respect `prefers-reduced-motion`.
9. **Maintain responsive layouts.** Ensure zero horizontal overflow across `1440px+`, `1280px`, `768px`, `390px`, and `320px` viewports.
10. **Use Context7 and Firecrawl MCP servers** when looking up documentation or researching reference designs.
11. **Never use Playwright MCP.** Use Antigravity's native browser capabilities for testing.
12. **Never claim an unverified result.** Report only directly observed command outputs and checks.

## Definition of Done
A task is complete only when all of the following pass:
- [ ] `npm run lint` exits with code `0` (strict TypeScript + static lint checks pass).
- [ ] `npm run build` exits with code `0` and produces an up-to-date `dist/` bundle.
- [ ] All interactive UI controls (3D orrery controls, workspace tabs, eligibility/document toggles, FAQ accordions, email CTA) work without runtime errors.
- [ ] Responsive layout has zero horizontal overflow from `320px` to `1440px+` and respects `prefers-reduced-motion`.
- [ ] No `.env` files, lock-file corruptions, secrets, or merge conflict markers exist in the repository.
