# Electric Field and Gauss’s Law Explorer

## Overview

Create an interactive classroom widget for calculus-based high school juniors and seniors learning electric fields from uniform charge distributions.

Students will explore four models:

- Uniformly charged solid sphere.
- Uniformly charged thin spherical shell.
- Infinitely long uniformly charged solid cylinder.
- Infinite uniformly charged slab.

The widget will connect a rotatable 3D scene, an adjustable Gaussian surface, a field-versus-distance graph, numerical results, and optional derivations.

### Learning objectives

Students should be able to explain how symmetry determines field direction, calculate enclosed charge, apply Gauss’s law, and interpret field behavior inside and outside each distribution.

### Style and typography

Follow the existing Style Guide at `/admin`, reusing shared components and design tokens.

| Element | Treatment |
|---|---|
| Page title | Source Sans Black/900, brand black |
| Panel headings and control labels | Source Sans Semibold/600 |
| Explanations | Source Sans Regular/400 |
| Equations and mathematical notation | Existing KaTeX `Tex` component |
| Numerical readouts | Source Sans with tabular numerals |
| Electric field arrows and graph curve | `--hw-secondary-blue`, `#539ADC` |
| Gaussian surface and observation markers | `--hw-brand-gold`, `#EDA300` |
| Charged object | Black outline and neutral shading |
| Charge sign | Explicit `+` and `−` marks |
| Actions and interface accents | `--hw-brand-red`, `#DA0016` |
| Text and graph axes | `--hw-brand-black`, `#000000` |

Use white surfaces, square corners, restrained separators, and existing spacing conventions. Give gold markers black outlines where needed; use black text alongside gold and blue graphical elements.

### Technical approach and boundaries

Use React/TypeScript, shared widget components, Three.js for the scene, SVG for the graph, and KaTeX for equations. Keep physics calculations independent of rendering.

Add `/physics` and `/physics/electric-field`. No backend, numerical superposition, conductor models, finite-cylinder calculations, or deployment work is included.

## Phase 1 — Page structure and style foundation

- Add the Physics homepage card, subject page, and lazy-loaded explorer route.
- Build the responsive widget layout: controls, central visualization and graph, and explanatory results.
- Reuse existing buttons, panels, typography, inputs, and metric components.
- Extend the current Source Sans font request to include weights 300 and 900.
- Scope new styles to the explorer.

**Acceptance:** The page is reachable through site navigation, follows the Style Guide, and stacks cleanly on narrow screens.

## Phase 2 — Physics model and calculations

- Define a distribution type and parameter model covering signed density, object size, and observation distance.
- Implement pure functions for field magnitude and direction, enclosed charge, flux, and material-boundary information.
- Use volume density for solid objects and surface density for the thin shell.
- Use fixed displayed length for the cylinder’s Gaussian surface and fixed displayed face area for the slab’s pillbox.
- Represent the shell’s surface using separate inner and outer field limits.
- Test centers, boundaries, interior and exterior behavior, zero density, and charge reversal.

**Acceptance:** All four models satisfy Gauss’s law and their expected analytic field relationships.

## Phase 3 — Controls, results, and field graph

- Add distribution selection and controls for density, radius or slab half-thickness, and observation distance.
- Keep density fixed when resizing the charged object.
- Display field magnitude and direction, enclosed charge, and flux with explicit units.
- Build the SVG magnitude-versus-distance graph with a blue curve, dashed black material boundary, and gold observation marker.
- Synchronize graph selection with the observation-distance control.
- Show the shell’s discontinuity without connecting its branches.

**Acceptance:** Controls, graph, and results update together correctly, including at zero density and the shell boundary.

## Phase 4 — Solid-sphere 3D scene

- Create the Three.js scene with rotation, zoom, resizing, and camera reset.
- Render the charged sphere, charge-sign markers, blue field arrows, and concentric gold Gaussian surface.
- Add a cutaway view and labels for object radius and Gaussian radius.
- Connect the scene to the existing controls and calculation functions.
- Dispose of rendering resources when navigating away.

**Acceptance:** Students can inspect interior and exterior fields; scene geometry and readouts remain synchronized.

## Phase 5 — Remaining 3D geometries

- Add the thin shell, infinite cylinder, and infinite slab.
- Render appropriate spherical, cylindrical, and pillbox Gaussian surfaces.
- Use continuation indicators and explicit labels for infinite idealizations.
- Preserve visible boundaries when charged objects and Gaussian surfaces overlap.
- Add toggles for field arrows, charge markers, Gaussian surface, and cutaway view.
- Add reset-all, restoring the initial sphere configuration.

**Acceptance:** Each model clearly distinguishes the physical charge distribution from the mathematical Gaussian surface.

## Phase 6 — Derivations and student prompts

- Add expandable derivations following symmetry → enclosed charge → flux integral → field.
- Explain field direction and which surface regions contribute flux.
- Include the relevant interior and exterior expressions.
- Add short prompts about center fields, boundary behavior, resizing at fixed density, and charge reversal.
- Add legends and arrow-scale explanations. Label charge markers as illustrative.
- Explain that rendered cylinder and slab edges are display truncations without physical end effects.

**Acceptance:** The explanations correctly connect each diagram to its equations and graph.

## Phase 7 — Accessibility and classroom usability

- Provide labeled keyboard-operable controls with at least 44 px interactive targets.
- Use text, signs, line patterns, and outlines alongside color.
- Verify readable graph labels, equations, legends, and numerical units.
- Respect reduced-motion preferences and avoid automatic camera rotation.
- Provide a WebGL fallback retaining controls, graph, equations, and numerical results.
- Check the stacked layout on phones and tablets.

**Acceptance:** Core exploration remains usable without 3D rendering and without relying on color alone.

## Phase 8 — Final verification and review

- Run physics unit tests, including flux consistency and boundary-limit checks.
- Verify synchronization across controls, scene, graph, and derivations.
- Check route navigation, reset behavior, viewport resizing, and rendering cleanup.
- Compare typography, controls, spacing, and colors with the Style Guide.
- Run relevant tests, the production build, and lint for changed code.
- Report completed functionality, validation results, and any remaining limitations.

**Acceptance:** The complete widget is ready for review before any deployment.

## Defaults applied throughout

- Start with a positive solid sphere: radius 1 m, density 1 nC/m³, observation distance 1.5 m.
- Default shell surface density to 1 nC/m².
- Show graphs and numerical results immediately; keep derivations expandable.
- Retain the same visual color roles when charge changes sign.
- Complete phases sequentially, keeping the explorer working at each phase boundary.

## Implementation status

- Current authorized scope: Phase 1 only.
- Phase 1 implemented: Physics navigation and routes, responsive page structure, scoped Style Guide styling, font weights, and direct-route hosting configuration.
- Phases 2–8 remain planned. Phase 1 uses explicitly labeled placeholders and disabled controls rather than simulated results.
