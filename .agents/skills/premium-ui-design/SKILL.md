---
name: premium-ui-design
description: >-
  Guides visual identity, editorial layout, typographic hierarchy, color systems,
  and art direction for the CSC Scholarship Agent landing page ("Atlas of Opportunity").
  Activate when designing sections, tokens, cards, or reviewing visual polish.
---

# Premium UI Design

## Activation Conditions
Activate this skill when defining visual tokens, designing page sections, composing dashboard mockups, or auditing visual consistency across the **CSC Scholarship Agent** product landing page.

## Core Principles
1. **Intentional Art Direction ("Atlas of Opportunity")**: Blend deep midnight blue (`#060A14`), obsidian surfaces (`#0B1120`), glacier cyan (`#38BDF8`), electric blue (`#3B82F6`), restrained violet (`#8B5CF6`), warm academic gold (`#EAB308` / `#F5C451`), and soft ivory (`#F8FAFC`).
2. **Visual Hierarchy**: Use oversized display typography paired with restrained, high-contrast body text (`65ch` max measure) and crisp hairline borders (`1px solid rgba(148,163,184,0.14)`).
3. **Editorial Asymmetry & Whitespace**: Alternate full-bleed atmospheric bands with asymmetric 2-column grids, generous vertical padding (`96px`–`128px` on desktop), and breathing room around interactive cards.
4. **Restraint Over Noise**: Avoid generic neon glow spam, multi-color gradient soup, unmotivated glassmorphism, and decorative clutter.

## Workflow
1. Review `DESIGN_RESEARCH.md` and `DESIGN_SYSTEM.md` before drafting new components.
2. Map each section's primary focal point (one clear visual anchor per viewport).
3. Enforce consistent surface elevation tiers (Canvas -> Elevated Card -> Interactive Inset).
4. Verify text contrast (>= 4.5:1 for body, >= 3:1 for large display/UI accents).
5. Audit spacing rhythm and alignment across adjacent sections.

## Common Mistakes
- Using pure `#000000` or `#FFFFFF` without atmospheric tinting, causing harsh glare.
- Giving every card a glowing border, which destroys hierarchy.
- Overcrowding interactive previews with unreadable micro-text (`< 12px`).
- Fabricating partner logos, fake student counts, or unverified metrics.

## Quality Checklist
- [ ] Palette adheres strictly to `DESIGN_SYSTEM.md` tokens.
- [ ] Every section has one unmistakable focal element and clear CTA/takeaway.
- [ ] Demonstration data is clearly labeled as sample preview content.
- [ ] Zero overlapping badges, clipped labels, or visual noise.
