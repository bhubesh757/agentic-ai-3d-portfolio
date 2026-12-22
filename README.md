# Bhubesh S R — 3D AI Agents Freelancing Portfolio

A production-grade 3D freelancing portfolio built around the **Obsidian Control Room** aesthetic (`Space Grotesk` + `Inter` + `JetBrains Mono`) and a procedural React Three Fiber **Agent Orchestration Core**.

## Features

- **3D Agent Orchestration Core** (`three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`):
  - Central obsidian glass & wireframe icosahedral core with custom GLSL Fresnel halo and metallic gyro rings.
  - 6 orbiting flagship project prism nodes linked via animated `CatmullRomCurve3` splines and traveling data packets.
  - Segmented amber **HITL Safety Torus** that locks and turns crimson/amber/emerald during the interactive `SafetyGate` lab.
  - Scroll-scrubbed 6-chapter camera rig + mouse parallax + reactive **Signal Beacon** while typing in the contact form.
  - Lazy-loaded WebGL chunk, WebGL error boundary, mobile particle reduction, and `prefers-reduced-motion` support.
- **Dual Mode Switcher (`3D: ON` ↔ `Fast-Read`)** in the floating glass navbar.
- **Flagship Case-Study Drawer (Tier 1)** with problem/architecture breakdown, flow topology, metrics, and a 5-step animated **Agent Trace Replay**.
- **Interactive Safety & Guardrails Lab** simulating `ALLOW / CONFIRM / BLOCK` verdicts synced to the 3D HITL torus.
- **Complete Works Catalog (Tiers 1–4)** including Enterprise Impact, Applied AI/Extensions/MCP, Private/NDA placeholders (no broken URLs), and a collapsible searchable archive of 40+ public repos.
- **Interactive 3-Step Scope Estimator** recommending an engagement tier and pre-filling the project brief.
- **Command Palette (`⌘K` / `Ctrl+K`)** and **"Ask My Portfolio" Floating RAG Assistant** grounded strictly in `src/data/portfolio.ts` (offline mock mode, with a `createLiveRagAdapter(endpoint)` hook for FastAPI/RAGForgeAI).

## Local Development

```bash
npm install
npm run dev
```

Build and type-check:

```bash
npm run typecheck
npm run build
npm run preview
```

## Customization

100% of editable content lives in **[`src/data/portfolio.ts`](src/data/portfolio.ts)**:

- Profile, availability badge, email, GitHub, LinkedIn, booking URL
- Proof strip metrics
- 6 freelance service pillars
- Tier 1 flagship projects & trace replay scripts
- Tier 2 enterprise impact, Tier 3 applied/MCP/private cards, Tier 4 archive repos
- Experience timeline, 4-step delivery process, skills matrix
- Engagement tiers & FAQ

## Deployment

### Vercel / Netlify
- Build command: `npm run build`
- Output directory: `dist`

### GitHub Pages
Set `base: '/<repo-name>/'` in `vite.config.ts` and publish `dist/` via GitHub Actions (`actions/deploy-pages`).

## Project Structure

```
src/
├── data/portfolio.ts          # Single source of truth for all content
├── store/usePortfolioStore.ts # Zustand state synced between 3D canvas & UI
├── lib/ragAssistant.ts        # Grounded local RAG retrieval + live API adapter
├── components/
│   ├── three/                 # Procedural R3F scene, core, nodes, safety ring
│   ├── ui/                    # FloatingNav, CaseStudyDrawer, CommandPalette, RagAssistant
│   └── sections/              # Hero, Services, Flagship, SafetyLab, Archive, About, Contact, Footer
├── App.tsx
└── index.css                  # Tailwind v4 + Obsidian Control Room tokens
```
