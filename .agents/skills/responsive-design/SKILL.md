---
name: responsive-design
description: >-
  Ensures mobile-first responsive engineering, fluid typography, adaptive
  navigation, touch-friendly controls, and zero horizontal overflow from 320px
  to 1440px+ viewports.
---

# Responsive Design

## Activation Conditions
Activate this skill when building page layouts, navigation bars, interactive dashboard previews, or testing across mobile, tablet, laptop, and desktop breakpoints.

## Detailed Instructions
1. **Target Breakpoints**: Validate at `320px` (small mobile), `390px` (mobile), `768px` (tablet), `1280px` (laptop), and `1440px`+ (large desktop).
2. **Fluid Typography & Spacing**: Use `clamp()` for display headings and responsive Tailwind utilities (`px-4 sm:px-6 lg:px-8`) so `320px` screens never clip headings or overflow horizontally.
3. **Adaptive Interactive Previews**: Complex desktop dashboards must gracefully stack or switch to clean horizontal-scrollable tabs / compact cards on `< 768px` without shrinking text below `12px` or causing page-level `scrollWidth > innerWidth`.
4. **Touch Targets**: Minimum `44px × 44px` interactive hit areas on mobile nav triggers, tabs, and FAQ toggles.
5. **Mobile Navigation**: Accessible slide-down or drawer menu with focus management, Escape key close, and automatic close on anchor navigation.

## Workflow
1. Design mobile layout structure first (`grid-cols-1`), then progressively enhance (`md:grid-cols-2`, `lg:grid-cols-12`).
2. Check every container with `overflow-x-clip` on decorative background layers (never `overflow-x: hidden` on root if it breaks sticky nav, or isolate background canvas in a fixed/absolute `overflow-hidden` layer).
3. Test every target viewport width (`320`, `390`, `768`, `1280`, `1440`) in browser inspection.

## Common Mistakes
- Wide hero mockups or orbital SVGs pushing `document.documentElement.scrollWidth` past `window.innerWidth` on `320px`.
- Multi-column workflow diagrams squished into unreadable tiny columns on mobile.
- Sticky headers without sufficient background contrast/backdrop blur when scrolling.

## Quality Checklist
- [ ] `document.documentElement.scrollWidth <= window.innerWidth` at 320px, 390px, 768px, 1280px, 1440px.
- [ ] Mobile menu opens, navigates smoothly, and closes cleanly.
- [ ] All buttons and tabs meet >= 44px touch ergonomics on mobile.
- [ ] Typography scales smoothly without awkward orphan wraps or clipped words.
