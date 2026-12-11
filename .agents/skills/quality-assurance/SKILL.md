---
name: quality-assurance
description: >-
  Guides end-to-end verification of the CSC Scholarship Agent application:
  TypeScript checks, production Vite build, native browser visual testing,
  accessibility audit, console checks, and responsive verification.
---

# Quality Assurance

## Activation Conditions
Activate this skill after building or modifying UI sections, before declaring any milestone complete, or when investigating layout, console, or build issues.

## Detailed Instructions
1. **Static & Build Verification**:
   - Run `npx tsc --noEmit` to verify strict TypeScript compliance.
   - Run `npm run build` and inspect bundle sizes and warnings.
2. **Browser Verification (Built-in / Native Browser Only)**:
   - Never install or use Playwright MCP or `playwright` packages.
   - Start `npm run dev` (outside sandbox if the user/browser needs local port reachability, or inspect via Antigravity `browser` subagent).
   - Verify all 10 sections render cleanly, check console for errors/warnings, test interactive dashboard tabs/filters, workflow stage switcher, FAQ accordions, and mobile drawer.
3. **Accessibility & Performance**:
   - Verify keyboard Tab navigation, visible focus states, ARIA attributes on tabs/accordions, `prefers-reduced-motion` behavior, and color contrast.
   - Check zero horizontal overflow across `1440px`, `1280px`, `768px`, `390px`, and `320px`.

## Workflow
1. Run `npx tsc --noEmit` and `npm run build`.
2. Start dev server and launch `browser` subagent to inspect live UI, interactions, console logs, and screenshots across desktop & mobile widths.
3. Log any defects, fix them, and re-run both build and browser checks after the final edit.

## Common Mistakes
- Declaring success because `npm run dev` started without running `npm run build`.
- Reporting tests or browser checks as passing without inspecting actual output after the final edit.

## Quality Checklist
- [ ] `npx tsc --noEmit` passed after final edit.
- [ ] `npm run build` passed after final edit.
- [ ] Zero runtime console errors or uncaught exceptions.
- [ ] All links, buttons, tabs, and accordions verified interactively.
- [ ] Responsive checks verified from 320px to 1440px.
