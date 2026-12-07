# Electric Field and Gauss’s Law Explorer

## Summary

Build an exploratory classroom widget for calculus-based high school juniors and seniors covering uniformly charged solid spheres, thin spherical shells, infinite solid cylinders, and infinite slabs.

Connect controls, a translucent 3D scene, an adjustable Gaussian surface, a field-magnitude graph, numerical results, and optional teaching content. Preserve the completed Phase 1 and expand the plan from eight to twelve phases.

Students should learn to explain how symmetry determines field direction, calculate enclosed charge, apply Gauss’s law, and interpret field behavior inside and outside each distribution.

## Confirmed design and behavior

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

### Layout and learning flow

- Keep controls left, scene and graph center, and results right on wide screens. On phones, stack controls, scene, graph, results, and teaching content; collapse secondary view settings.
- Make exploration immediately available. Include optional conceptual prompts with revealable answers and expandable derivations; no grading or saved student responses.
- Use translucent materials, clear boundaries, sampled field arrows, and a fixed cutaway toggle.

### Parameters and interaction

- Support density and alternative charge modes: total charge for spheres, charge per length for the cylinder, and charge per area for the slab. Resizing preserves the active input and recalculates its counterpart. Switching modes preserves the physical setup.
- Remember parameters, input mode, and observation distance separately for each model while mounted. Share display toggles across models. Reloading or remounting restores defaults.
- Adjust observation distance through a slider, numeric input, or graph selection. Scene dragging rotates the camera.
- Use nonnegative distance throughout, measured from the center, cylinder axis, or slab midplane.
- Fix and label the cylinder Gaussian length at 1 m and slab pillbox face area at 1 m².

### Technical approach and boundaries

Use React/TypeScript, shared widget components, Three.js for the scene, SVG for the graph and fallback diagram, and the existing KaTeX component for equations. Keep physics independent of rendering.

Retain `/physics` and `/physics/electric-field`. No backend, deployment, conductor models, numerical superposition, or finite-cylinder calculations are included.

## Phase 1 — Page structure and style foundation — Complete

Preserve the implemented navigation, `/physics` and `/physics/electric-field` routes, responsive panel structure, scoped styles, font weights, and direct-route hosting configuration.

**Acceptance:** Existing Phase 1 behavior remains intact. Later phases replace placeholders as their functionality becomes available.

## Phase 2 — Physics model and calculations

- Define typed models for distributions, parameters, charge-input modes, and calculation results.
- Implement pure functions for density/charge conversion, field magnitude and direction, enclosed charge, flux, and boundary classification.
- Model the shell using surface density; use volume density for solid distributions.
- Calculate both shell field limits, while rejecting exact-boundary observation states in the interactive widget.
- Handle zero density, charge reversal, centers, and continuous material boundaries explicitly.

**Acceptance:** Analytic results and conversions satisfy Gauss’s law across all four models.

## Phase 3 — Parameter controls and exploration state

- Enable model selection, charge mode, charge input, size, and observation controls.
- Use size limits of 0.1–5 m and observation-distance limits of 0–15 m.
- Provide a convenient signed charge slider range of −10 to +10 in the displayed nC-based units. Numeric charge inputs accept larger finite values; expand the slider extent to include such values.
- Accept decimal inputs. Retain the last valid exploration state during incomplete or invalid edits, with a nearby validation message. Reject values that produce nonfinite calculations.
- Preserve density during density-mode resizing and preserve alternative charge during charge-mode resizing.
- Retain per-model settings and implement Reset all.

**Acceptance:** Mode switching preserves the physical setup, model switching restores its settings, and invalid edits never corrupt displayed calculations.

## Phase 4 — Results and interactive field graph

- Display field magnitude, textual direction, signed enclosed charge, and signed flux with explicit units and readable numerical formatting.
- Plot field magnitude against nonnegative distance, with a blue curve, dashed black material boundary, and gold observation marker.
- Support graph selection and dragging, synchronized with the observation control.
- Start with automatic axes and provide an axis-lock option. Locked plots clip overflow, indicate off-screen values, and offer “Fit graph” to unlock and rescale.
- Render shell branches separately. An exact-boundary input or graph selection retains the previous valid observation and explains that a different distance is required.
- Display a zero-field graph without dividing by a zero axis range.

**Acceptance:** Controls, results, and graph agree for every valid state, including neutral charge and shell-boundary attempts.

## Phase 5 — Solid-sphere 3D foundation

- Build the Three.js lifecycle, responsive canvas, camera rotation, zoom, and Reset view.
- Render a translucent charged sphere with clear outlines, sparse illustrative charge signs, a gold Gaussian surface, and radius labels.
- Start in an exterior perspective view with arrows, charge signs, and Gaussian surface enabled; cutaway disabled.
- Connect geometry to validated exploration state and dispose of resources on unmount.

**Acceptance:** Interior and exterior observation states remain synchronized with the controls and readouts.

## Phase 6 — Remaining 3D geometries

- Add the thin shell, infinite solid cylinder, and infinite slab with appropriate Gaussian surfaces.
- Center the cylinder Gaussian surface on the axis and the slab pillbox on the midplane.
- Add continuation indicators and visible infinite-model labels.
- Preserve recognizable object and Gaussian boundaries when their surfaces overlap.
- At zero observation distance, explain the degenerate Gaussian surface rather than drawing a misleading finite surface.

**Acceptance:** Every scene distinguishes the charged material from the mathematical Gaussian surface and identifies display truncations.

## Phase 7 — Field arrows, cutaways, and scene clarity

- Sample field arrows at multiple distances, using the physics functions for direction and magnitude.
- Use a compressed arrow-length scale with an explicit legend; omit zero-field arrows.
- Add a fixed geometry-appropriate cutaway toggle that clips the charged object while retaining the full Gaussian surface.
- Add shared toggles for arrows, charge signs, Gaussian surface, and cutaway.
- Use neutral materials and explicit signs for charge polarity; retain the same blue and gold roles when charge reverses.
- Ensure translucent layers remain legible from different camera angles.

**Acceptance:** Scene features communicate direction and structure without implying that illustrative signs represent individual physical charges.

## Phase 8 — Derivations and conceptual prompts

- Add expandable derivations ordered as symmetry → enclosed charge → flux integral → field.
- Include interior/exterior expressions, direction explanations, and contributing versus noncontributing Gaussian faces.
- Explain fixed-density and fixed-charge resizing, shell discontinuity, and infinite-model assumptions.
- Provide prompts with revealable answers covering centers, boundaries, resizing, charge reversal, and Gaussian-dimension cancellation.
- Explain that rendered cylinder and slab ends introduce no physical end effects.

**Acceptance:** Teaching content matches the selected distribution and active charge mode.

## Phase 9 — 2D fallback and rendering resilience

- Provide an SVG cross-section when WebGL is unavailable or its context is lost.
- Include the charged region, Gaussian boundary, observation position, field direction, and relevant labels.
- Preserve working controls, results, graph, and teaching content.
- Show a concise explanation of the fallback.

**Acceptance:** Students can complete the core exploration without 3D rendering.

## Phase 10 — Accessibility and responsive refinement

- Provide labeled keyboard controls and interactive targets of at least 44 px.
- Make graph selection keyboard-operable and communicate validation clearly.
- Pair color with labels, signs, outlines, and line patterns.
- Verify readable equations, units, legends, and numerical values.
- Respect reduced motion; do not automatically rotate the camera.
- Refine desktop and tablet proportions and verify the confirmed mobile stacking order.

**Acceptance:** Core interactions work with keyboard input, touch, narrow screens, and the fallback diagram.

## Phase 11 — Integrated verification

- Test analytic values, conversions, charge reversal, zero charge, centers, continuous boundaries, shell limits, and flux consistency.
- Test both resizing modes, per-model state restoration, invalid inputs, shell-boundary rejection, and both reset actions.
- Verify graph synchronization, axis locking, clipping indicators, and Fit graph.
- Check geometry changes, cutaways, camera interactions, fallback behavior, resizing, navigation, and rendering cleanup.

**Acceptance:** Automated physics checks and targeted interaction checks pass, with remaining limitations documented.

## Phase 12 — Final design and classroom review

- Compare typography, colors, controls, spacing, and panel hierarchy with the Style Guide.
- Review translucent scenes and diagrams for instructional clarity.
- Verify prompt answers, derivations, units, and infinite-model explanations.
- Run relevant tests, production build, and lint for changed code.
- Record completed functionality, verification evidence, and remaining limitations in this same plan.

**Acceptance:** The widget is ready for user review before deployment.

## Defaults and implementation constraints

- Start with the solid sphere in density mode: radius 1 m, density +1 nC/m³, observation distance 1.5 m.
- Initialize other models in density mode with size 1 m and observation distance 1.5 m; use +1 nC/m³ for solid distributions and +1 nC/m² for the shell.
- Display graph and results immediately; keep derivations and prompt answers collapsed.
- Reset view restores only the camera. Reset all restores every model’s initial parameters, sphere selection, display toggles, automatic graph axes, and camera.
- Use SI calculations internally and nC-based charge inputs. Distinguish slab charge per area from shell surface density in labels.
- Keep widget state, physics results, and graph configuration typed and internal; no backend or public API is required.
- Complete phases sequentially and keep the explorer usable at each phase boundary.
- Preserve unrelated uncommitted work. Follow repository branch instructions unless the user explicitly requests the same branch for a task; do not commit without explicit authorization.

## Implementation status

- Phase 1 is complete: Physics navigation and routes, responsive page structure, scoped Style Guide styling, font weights, and direct-route hosting configuration.
- Phases 2–12 remain planned. Phase 1 uses explicitly labeled placeholders and disabled controls rather than simulated results.
- This revision authorizes documentation changes only; it does not authorize implementing Phases 2–12.
