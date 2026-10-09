# Akshay Kumaran — Portfolio

An Apple-product-page-inspired personal site: React + TypeScript, Tailwind CSS v4,
Motion for scroll choreography, and three hand-written Three.js scenes.

## Running

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # → build/
npm run typecheck
```

## Structure

```
src/
  index.css              Design tokens + Tailwind entry. Single source of truth
                         for colour, type, easing and the custom utilities.
  lib/                   Theme, reduced-motion, active-section hooks; the shared
                         motion language (easing curves, reveal variants).
  three/
    ThreeCanvas.tsx      Renderer + rAF lifecycle shared by every scene. Pauses
                         when off-screen or the tab is hidden; disposes cleanly.
    AuroraOrb.tsx        Hero. Noise-displaced icosahedron with a fresnel rim.
    TechGlobe.tsx        Skills. Draggable sphere of technology labels.
    GradientField.tsx    Contact. Domain-warped fbm wash on a single quad.
    lazy.tsx             Dynamic-import wrappers — three.js stays out of the
                         initial bundle and loads as each scene approaches.
    fallbacks.tsx        CSS stand-ins for no-WebGL and for Suspense.
  components/
    primitives/          Reveal, Section, SectionHeading, TiltCard, Magnetic,
                         SplitText, Button, Marquee, WhenNear.
    *.tsx                The page sections.
  components/ui/         Unused shadcn/ui components from the original Figma
                         export. Nothing imports them; kept for future use.
```

## Notes

- **Theme** is class-based (`.dark` on `<html>`), persisted to `localStorage`,
  defaulting to the OS preference. An inline script in `index.html` applies it
  before first paint so there is no flash.
- **WebGL scenes** read their colours from CSS custom properties at setup, so
  they are re-created on a theme change (`themeKey` prop).
- **Reduced motion** is honoured everywhere: scenes render a single static
  frame, and scroll reveals resolve immediately.
- Without WebGL, each scene falls back to a CSS gradient in the same palette.

Originally generated from a Figma Make export; the Tailwind build, design
system and 3D layer were rebuilt from scratch.
