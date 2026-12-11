---
name: motion-design
description: >-
  Creates extraordinary cinematic landing pages and immersive web experiences
  using real-time 3D environments, Three.js, React Three Fiber, Motion for
  React, interactive 2D motion graphics, orbital systems, particle simulations,
  cinematic camera movements, kinetic typography, and GPU-optimized animations.
  Specializes in unique premium experiences rather than generic website
  animations. Supports responsive layouts and reduced-motion accessibility.
---

# Cinematic 3D Motion Design & Immersive Experiences

## 1. Creative Philosophy

Create visually extraordinary digital experiences that feel like interactive
cinematic environments rather than conventional websites.

Every animation must communicate a purpose, create visual depth, and strengthen
the identity of the product.

Avoid generic templates, repetitive floating cards, ordinary gradient
backgrounds, predictable animations, and overused landing page designs.

The objective is to create an original visual identity that makes visitors
remember the experience.

## 2. Signature Visual Direction: Celestial Motion

For educational, scholarship, technology, and international platforms,
prioritize a cinematic visual language inspired by space, exploration,
global connectivity, and futuristic architecture.

For the CSC Scholarship website, use the following creative direction:

- A realistic, continuously rotating 3D Earth as the main visual attraction.
- Golden orbital paths circulating around the Earth.
- Small illuminated particles moving through orbital trajectories.
- Floating academic objects such as graduation caps, books, certificates,
  and university-inspired architectural structures.
- Subtle Chinese architectural silhouettes integrated into the environment.
- Atmospheric lighting, cinematic depth, and elegant environmental effects.
- Smooth camera movements that create the feeling of exploring a living world.
- Beautiful transitions between the hero text and the 3D environment.

Make the 3D environment feel like a journey through global educational
opportunities.

Do not simply place unrelated 3D objects randomly on the screen.

## 3. Advanced 3D Animation

Use real 3D rendering when the design requires genuine spatial depth.

Preferred technologies:

- Three.js for custom 3D scenes.
- React Three Fiber for React-based 3D environments.
- Drei for useful 3D scene helpers when using React Three Fiber.
- GLTF/GLB models for optimized 3D assets.
- Motion for React for interface and transition animations.

### Required 3D techniques

1. Continuous Earth rotation with natural orbital movement.
2. Cinematic camera movement with smooth interpolation.
3. Multiple depth layers to create a sense of scale.
4. Dynamic lighting with subtle atmospheric glow.
5. Controlled particle movement and orbital trajectories.
6. Interactive object rotation and subtle pointer-based parallax.
7. Smooth transitions between different visual states.
8. Responsive 3D camera positioning for different screen sizes.

### Advanced visual effects

Where appropriate, implement:

- Atmospheric glow around the Earth.
- Subtle bloom and light scattering.
- Star fields and constellation networks.
- Floating dust and illuminated particles.
- Depth-based lighting and shadows.
- Shader-based effects when they provide meaningful visual value.
- Elegant trails following orbital objects.

Avoid excessive post-processing and expensive effects that reduce performance.

## 4. Original 2D Motion Graphics

Use 2D animation to complement the 3D environment.

Create:

### Orbital Interface
- Thin animated orbital lines.
- Small glowing nodes.
- Rotating geometric symbols.
- Minimal coordinate indicators.
- Elegant circular information elements.

### Kinetic Typography
- Smooth character-by-character or word-by-word headline reveals.
- Staggered text entrances.
- Subtle opacity and vertical transitions.
- Elegant animated text highlights.
- Clear typography hierarchy.

### Interactive Elements
- Magnetic-inspired button movement, used subtly.
- Smooth hover feedback.
- Animated navigation indicators.
- Floating information panels.
- Elegant loading transitions.
- Interactive visual connections between related elements.

2D elements must enhance the 3D scene rather than compete with it.

## 5. Cinematic Camera & Motion Direction

Camera movement is a major part of the experience.

Use:

- Slow orbital camera movements.
- Smooth zoom-in and zoom-out transitions.
- Controlled horizontal and vertical camera drift.
- Subtle parallax based on pointer movement.
- Natural easing and interpolation.
- Carefully designed entrance and exit transitions.

The movement should feel elegant, cinematic, and continuous.

Never use aggressive camera shaking, sudden zooms, or random movement.

Keep important content visible and readable at all times.

## 6. Animation Architecture

Build reusable animation components inside:

src/
  animations/
    OrbitalCanvas.jsx
    EarthScene.jsx
    ParticleField.jsx
    OrbitalPaths.jsx
    CinematicCamera.jsx
    KineticHeadline.jsx
    RevealBlock.jsx
    FloatingElements.jsx
    MotionBackground.jsx

Organize components according to the existing project architecture.

Do not create unnecessary files or duplicate existing functionality.

Use:
- React Three Fiber for genuine 3D environments.
- Three.js for custom rendering and effects.
- Motion for React for interface transitions and 2D animations.
- CSS transforms for lightweight visual effects.
- SVG for crisp 2D graphics and orbital diagrams.

Do not attempt to create a complex 3D environment using only CSS transforms.

## 7. Motion Design Principles

Follow these principles:

### Continuous Ambient Motion
- Slow Earth rotation.
- Gentle orbital movement.
- Subtle particle drifting.
- Natural environmental animation.

### Entrance Animation
- Cinematic headline reveal.
- Smooth staggered text appearance.
- Gradual environmental fade-in.
- Controlled visual hierarchy.

### Interactive Motion
- Smooth pointer-based parallax.
- Responsive hover states.
- Spring-based button feedback.
- Natural camera response.

### Scroll Motion
- Use viewport-triggered animations.
- Trigger content reveals only once unless repetition has a clear purpose.
- Keep transitions short and elegant.
- Avoid excessive movement between sections.

## 8. Performance & Rendering Optimization

Performance is part of design quality.

- Prefer GPU-friendly transform and opacity animations.
- Avoid continuously animating layout properties.
- Use instanced meshes for repeated particles and objects.
- Limit particle counts according to device capabilities.
- Optimize 3D models and textures.
- Use compressed textures and appropriate model formats.
- Avoid unnecessary React state updates on every animation frame.
- Use requestAnimationFrame through the appropriate rendering framework.
- Pause or simplify rendering when the scene is not visible.
- Avoid unnecessary post-processing.
- Prevent memory leaks and dispose of unused 3D resources.
- Avoid excessive blur and transparent overlapping layers.

Target smooth 60 FPS on capable devices, while adapting to weaker hardware.

## 9. Responsive 3D Experiences

The experience must look intentional on:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

For mobile devices:

- Adjust camera distance and field of view.
- Reduce particle density.
- Simplify expensive lighting and effects.
- Preserve the main 3D focal point.
- Prevent text and buttons from overlapping the 3D scene.
- Maintain comfortable touch interactions.

Never simply shrink the desktop composition.

## 10. Accessibility

- Wrap Motion for React animations in MotionConfig with reducedMotion="user".
- Respect prefers-reduced-motion in CSS.
- Provide a static or simplified visual alternative.
- Do not use flashing or rapidly changing visual effects.
- Maintain sufficient text contrast.
- Never sacrifice readability for animation.

## 11. Strict Design Rules

NEVER:
- Use generic animation templates without adapting them to the product.
- Use static images as a substitute for requested real-time 3D scenes.
- Add random floating objects without visual purpose.
- Continuously bounce ordinary text.
- Make the hero headline difficult to read.
- Overload the page with particles and glowing effects.
- Sacrifice responsiveness for desktop visual effects.
- Introduce unnecessary dependencies.
- Rebuild unrelated website pages.
- Invent working AI functionality or product capabilities.

ALWAYS:
- Design around one strong visual concept.
- Use layered depth and meaningful movement.
- Maintain a clear focal point.
- Combine 3D and 2D animation thoughtfully.
- Make animation smooth and purposeful.
- Keep content readable.
- Optimize rendering for real devices.

## 12. Quality Assurance Checklist

Before completing any animated experience, verify:

[ ] Real 3D rendering is implemented where required.
[ ] The main 3D environment continuously animates.
[ ] Camera movement is smooth and controlled.
[ ] 2D graphics complement the 3D environment.
[ ] Typography remains crisp and readable.
[ ] No unwanted layout shifts occur.
[ ] Mobile rendering is optimized.
[ ] Reduced-motion preferences are respected.
[ ] No major rendering errors occur.
[ ] No unnecessary CPU or GPU consumption.
[ ] No broken interactions.
[ ] The final result looks distinctive rather than template-generated.

## 13. Final Creative Standard

Think like a creative director, motion designer, 3D artist,
and senior frontend engineer working together.

Do not settle for an ordinary website with a few animated elements.

Create a complete visual experience with cinematic depth,
purposeful movement, elegant interaction, and a memorable identity.

For scholarship and education websites, communicate exploration,
ambition, international opportunities, and academic excellence
through the visual language of the experience.

The final result should feel like a premium digital product
designed by an exceptional creative technology studio.
