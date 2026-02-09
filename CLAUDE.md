# CLAUDE.md — Cyclotron Website

## Project Overview

**Cyclotron** is a static marketing website for the RadiantForge platform — an AI-driven digital twin system for radiation and EMI hardening across defense, space, and critical infrastructure. The site consists of a landing page and an interactive demo/simulator.

**Live site:** Served as static HTML (no build step required)

## Repository Structure

```
cyclotron-website/
├── index.html                  # Main landing page (~1,240 lines)
├── demo.html                   # Interactive RadiantForge simulator demo (~2,350 lines)
├── hero-satellites.jpg          # Hero section image
├── chip.jpg                     # Problem section image
├── simulation.jpg               # Technology section image (legacy)
├── hero-interference.png         # Solution section — matter-wave interference visual
├── interferometer-hardware.png   # Solution section — atom interferometer hardware
├── platform-dashboard.png        # Technology section — sensor data dashboard
├── gps-denied-nav.png            # Who It Serves section — submarine navigation
├── federated-learning.png        # Governance section — federated learning network
└── CLAUDE.md                    # This file
```

## Architecture

This is a **zero-dependency static site** — no build tools, no frameworks, no package.json.

- **Pure HTML5** with embedded `<style>` and `<script>` blocks
- **Vanilla JavaScript** (ES6+) — no libraries or CDN imports
- All CSS and JS is inline within the HTML files
- Images are served from the repository root

## Key Files

### `index.html` — Landing Page
Sections: Navigation, Hero, Problem, Solution, Metrics, Who It Serves, Technology, Governance, Vision, Partnership Form (CTA), Footer.

- **Form submission** via [Formspree](https://formspree.io/f/mojnaqqv)
- **Sticky navigation** with backdrop-filter blur
- **Responsive** with breakpoints at 640px, 768px, and 1024px

### `demo.html` — RadiantForge Simulator
A 3-column app layout (sidebar inputs | 3D visualization | results panel) that simulates radiation and EMI analysis.

- **State management** via a global `state` object
- **Simulation engine** with physics-inspired calculations (inverse square law, temperature factors)
- **Radiation sources**: Cobalt-60, Cesium-137, Proton, Heavy Ion, Neutron
- **Analysis types**: TID, SEU, SEL, EMI Susceptibility, EMI Emissions
- **Interactive 3D chip visualization** with CSS transforms, heat maps, EMI interference patterns
- **Real-time spectrum analyzer** with animated bars
- `noindex, nofollow` meta tag (not intended for search indexing)

## CSS Conventions

- **CSS Variables** defined in `:root` for theming (colors, spacing, typography, transitions)
- **Dark theme**: Primary background `#0d0d0f`, accent color `#e8d44d` (gold)
- **Semantic color tokens**: `--color-success` (#4ade80), `--color-warning` (#fbbf24), `--color-danger` (#f87171), `--color-emi` (#a78bfa)
- **BEM-like naming**: `.component`, `.component-element`, `.component--modifier`
- **Grid system**: CSS Grid with 12-column desktop, 8-column tablet, 1-column mobile
- **Mobile-first responsive** via `@media (max-width: ...)` breakpoints
- **Hardware-accelerated animations** using `transform` and `opacity`

## JavaScript Patterns (demo.html)

```javascript
// Global state object pattern
const state = { params: {...}, analysisTypes: [...], isProcessing: false };

// Utility functions
const randomInRange = (min, max) => Math.random() * (max - min) + min;

// Direct DOM manipulation
document.getElementById('element-id');
document.querySelectorAll('.class').forEach(el => { ... });

// Event-driven with delegation
document.querySelectorAll('.form-input').forEach(input => {
  input.addEventListener('change', handler);
});

// Async simulation with step-by-step processing overlay
async function runSimulation() { ... }
```

## Development Workflow

### No Build Step
Files are served directly. Open `index.html` or `demo.html` in a browser to preview.

### No Tests, Linters, or Formatters
There is no testing infrastructure, ESLint, Prettier, or CI/CD pipeline configured.

### Deployment
Static files — deploy to any web server or static hosting service (GitHub Pages, Vercel, Netlify, S3, etc.).

## Editing Guidelines

1. **All CSS is in `<style>` blocks** at the top of each HTML file — keep styles organized by section with comment headers
2. **All JS is in `<script>` blocks** at the bottom of `demo.html` — there is no external JS
3. **Images go in the repository root** alongside the HTML files
4. **Maintain the dark theme** — use existing CSS variables, do not hardcode colors
5. **Preserve responsive breakpoints** at 640px, 768px, and 1024px
6. **Keep it vanilla** — do not introduce npm, build tools, or external dependencies
7. **Form submissions** go through Formspree — the endpoint is `https://formspree.io/f/mojnaqqv`

## Contact / Brand

- **Company**: Cyclotron
- **Product**: RadiantForge
- **Email**: partners@cyclotron.us
- **Accent color**: Gold/yellow (#e8d44d)
- **Copyright**: 2026 Cyclotron
