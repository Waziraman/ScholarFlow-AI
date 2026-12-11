---
name: frontend-engineering
description: >-
  Enforces React, TypeScript, Vite, Tailwind CSS, semantic HTML, and modular
  component architecture standards for CSC Scholarship Agent. Activate when
  scaffolding, implementing, or refactoring frontend modules.
---

# Frontend Engineering

## Activation Conditions
Activate this skill when creating or modifying files under `src/`, configuring Vite/TypeScript/Tailwind, or building interactive UI features.

## Detailed Instructions
1. **Architecture**: Organize code cleanly into `src/components/`, `src/sections/`, `src/animations/`, `src/hooks/`, `src/data/`, and `src/styles/`.
2. **TypeScript Discipline**: Enable `strict: true` in `tsconfig.json`. Define explicit prop interfaces and union types for interactive tabs, workflow stages, and demonstration datasets. Avoid `any` and non-null assertions without guards.
3. **Composable Components**: Keep components focused and single-purpose. Extract shared primitives (e.g., `SectionShell`, `Badge`, `Button`, `Eyebrow`) instead of duplicating Tailwind class strings.
4. **Semantic HTML & A11y**: Use `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<button type="button">`, proper `aria-controls`/`aria-expanded`/`role="tablist"` attributes, and visible `:focus-visible` rings.
5. **Up-to-date APIs**: Consult Context7 MCP (when connected) or official library docs before using Tailwind CSS v4, Motion for React (`motion/react`), or React 19 patterns.

## Workflow
1. Check existing types and data structures in `src/data/` and `src/components/`.
2. Build or update components with clean TypeScript interfaces.
3. Wire interactive state cleanly (tabs, filters, email draft preview, FAQ accordion, mobile drawer).
4. Run `npx tsc --noEmit` and `npm run build` to verify zero type or bundle errors.

## Common Mistakes
- Importing from deprecated `framer-motion` paths when using the `motion` package (`motion/react`).
- Using clickable `<div>` elements instead of `<button>` or `<a>`.
- Leaving unused variables, dead props, or console debug logs in production code.

## Quality Checklist
- [ ] `npx tsc --noEmit` passes with zero errors.
- [ ] `npm run build` succeeds cleanly.
- [ ] All interactive controls use native semantic elements and keyboard focus styles.
- [ ] No fabricated backend claims; demo data is cleanly separated in `src/data/`.
