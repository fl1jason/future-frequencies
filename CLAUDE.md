# Ess — The Sound Man: Claude Project Guidelines

## Overview

Astro + React artist website for **Ess — The Sound Man**, a West London deep/organic house DJ rooted in UK sound-system culture. Rebranded in December 2026 from the earlier "Future Frequencies" / "resonance" events brand.

**Source of truth for the brand:** `rebrand/BRAND GUIDLINES.pdf` (plus bios, one-sheet and photos in `rebrand/`). Use "Ess" as the name (the guidelines' "YES ESS" is not used on the site).

## Tech Stack

- **Framework**: Astro (static generation)
- **Components**: React for interactive pieces (radio status, MagicRings); `.astro` components for static sections
- **Styling**: CSS with design tokens (no CSS-in-JS)
- **3D**: Three.js (MagicRings hero shader)
- **Deployment**: Render, auto-deploys on push to `main` (see `render.yaml`)

## Design Principles

### Visual Identity

- **Colour palette**: black `#080808` and white as the foundation (75–90%), neon green `#B7FF00` for focal points and calls to action, neon purple `#A100FF` as a supporting accent. Restrained neon, never on every element.
- **Typography**: Archivo at 125% width, weight 900, uppercase (display); Inter (body). Two families only.
- **Aesthetic**: high contrast, strong blocks, oversized type, waveform lines, subtle frequency rings, generous space
- **Never**: clutter, competing effects, flashy EDM styling, over-designed logo treatments, fake social proof or sold-out claims, health claims

### Motion

- Gentle pulse, scan or flicker; nothing that competes with the music
- Respect `prefers-reduced-motion` (handled globally in tokens.css)

### Photography

- Documentary, intimate, dark, warm and cinematic; preserve skin tones
- Ess listening, selecting, mixing; speaker stacks, cones, hands on controls; real rooms and crowds captured respectfully
- Avoid generic DJ stock photos, over-saturated neon filters, drug-related or spiritual stock imagery

### Voice

- Confident, grounded, human, specific. Invite people in; don't lecture.
- Avoid overusing "healing", "conscious", "transformational", "life-changing"

## Project Structure

```
src/
├── assets/brand/   # Ess logo (full + small), Vibe25 logo
├── assets/images/ess/  # Photos of Ess (optimised at build time)
├── components/     # React (.tsx) and static Astro (.astro) components
├── layouts/        # Base.astro (head/meta, Navbar, Footer)
├── content/journal/ # Journal articles (Markdown) and their images
├── pages/          # index, listen, mixes, events, journal, about, bookings
├── styles/         # tokens.css (design system)
├── data/           # site.ts, radio.ts, events.ts, mixes.ts — edit content here
└── utils/          # useRadioStatus hook
public/press/       # Downloadable press photos and logo
```

## Key Files to Know

- **`src/data/site.ts`** — name, brand line, email, socials, nav, short bio
- **`src/data/radio.ts`** — radio show schedule (Vibe25 Radio, Fridays), first show date, stream URL; on-air logic
- **`src/data/events.ts`** — upcoming events
- **`src/data/mixes.ts`** — Mixcloud recordings (paste the path from the Mixcloud URL)
- **`src/styles/tokens.css`** — all design tokens
- **`src/components/ListenLive.tsx`** — Listen Live page: live player when on air, show advert otherwise. Preview states with `?radio=live|scheduled|coming-soon`.
- **`src/components/MagicRings.tsx`** — Three.js shader-based ring animation

### Journal

Articles are Markdown files in `src/content/journal/` (an Astro content collection, schema in `src/content.config.ts`). The file name is the URL slug. Copy `src/content/journal/_template.md` to start a new one; photos go in `src/content/journal/images/`. `draft: true` shows the article in `npm run dev` but leaves it out of the production build.

## Building Sections

### Component Template

```tsx
import React from 'react';
import './Section.css';

interface SectionProps {
  theme?: 'default' | 'cool' | 'warm';
}

export default function Section({ theme = 'default' }: SectionProps) {
  return (
    <section className="section">
      <h2>Section Title</h2>
      {/* Content */}
    </section>
  );
}
```

### CSS Template

Always use CSS variables for colors, spacing, typography:

```css
.section {
  padding: var(--space-10xl) var(--space-6xl);
  background: var(--color-bg-dark);
}

.section h2 {
  font-family: var(--font-display);
  font-size: var(--text-5xl);
  color: var(--color-text-primary);
  margin-bottom: var(--space-4xl);
}
```

### Page Template

```astro
---
import Base from '@layouts/Base.astro';
import MySection from '@components/MySection';
---

<Base title="Page Title" description="Meta description">
  <MySection client:load theme="default" />
</Base>
```

## Astro Directives

- **`client:load`** — Load React component immediately (use for interactive components)
- **`client:idle`** — Load when browser is idle (use for non-critical interactive elements)
- **`client:never`** — No JavaScript (use for pure static content)

Use `client:load` for MagicRings, animations, and interactive components.

## Performance Guidelines

1. **Keep JavaScript minimal** — Use Astro's static generation whenever possible
2. **Image optimization** — Use Astro's Image component for automatic optimization
3. **Lazy load** — Use `client:idle` for below-fold interactive components
4. **CSS variables** — Faster than CSS-in-JS for theming
5. **No inline styles** — Use CSS files with design tokens
6. **Avoid unnecessary animations** — Motion should have purpose

## Content Structure (Upcoming)

Based on the brand brief, build these sections in order:

1. **Autumn Series** — Featured events with chapter switcher and countdown
2. **Philosophy** — 4 core principles (Sound First, Atmosphere, Community, Authentic)
3. **About** — Founder story (Ess from West London)
4. **The Experience** — Deep dive into what makes events immersive
5. **Sound System** — Authority page on sound quality and system design
6. **Events** — Individual event pages with full details
7. **Gallery** — Editorial photography/video
8. **Journal** — Articles (7 content pillars)
9. **Newsletter** — "Join The Frequency" signup
10. **Contact** — Bookings, collaborations, partnerships

## Styling Approach

- **No Tailwind** — Use CSS variables and semantic classes
- **No CSS-in-JS** — Use CSS files for all styling
- **No SCSS/SASS** — Vanilla CSS with custom properties (simpler, faster)
- **BEM-lite** — Simple class naming (section-name, element-name)

Example:
```css
.autumn-series { /* Component */ }
.autumn-series-chapters { /* Subcomponent */ }
.autumn-series-chapter { /* Element */ }
.autumn-series-chapter.active { /* Modifier */ }
```

## Commands

```bash
npm run dev        # Start dev server (http://localhost:4321)
npm run build      # Build for production
npm run preview    # Preview production build locally
npm run astro      # Run astro CLI commands
```

## Testing

- Build locally before committing: `npm run build`
- Check console for errors/warnings
- Test on mobile breakpoints
- Check the Listen Live page with ?radio=live, ?radio=scheduled and ?radio=coming-soon

## Git Workflow

- Commit frequently with clear messages
- Group related changes together
- Include what and why, not how (that's in code)
- Example: "Build Autumn Series section with event countdown"

## Browser Compatibility

- Modern browsers only (Chrome, Firefox, Safari, Edge)
- Requires WebGL2 for MagicRings animation
- Mobile support for iOS 12+, Android Chrome

## CSS Custom Properties Reference

### Colors (Edit in tokens.css)
```
--color-primary                /* Neon green #B7FF00: focal points, CTAs */
--color-bg-dark                /* Main background */
--color-bg-darker              /* Section backgrounds */
--color-text-primary           /* Main text */
--color-text-secondary         /* Secondary text */
--color-text-tertiary          /* Tertiary text */
--color-border-light           /* Light borders */
--color-accent-warm            /* Warm accent */
```

### Typography
```
--font-display                 /* Archivo, 125% width, 900 (headings) */
--font-body                    /* Inter (body) */
--font-mono                    /* Monospace (code/meta) */

--text-xs, --text-sm ... --text-7xl    /* Font sizes */
--weight-normal, --weight-bold         /* Font weights */
--lh-tight, --lh-normal, etc           /* Line heights */
--ls-tight, --ls-wide, etc             /* Letter spacing */
```

### Spacing
```
--space-xs (4px) ... --space-10xl (120px)  /* Padding/margin scale */
```

### Animation
```
--duration-fast, --base, --slow            /* Durations */
--easing-ease-in, --ease-out, --in-out     /* Easing functions */
@keyframes ffFade, ffSlideUp, ffPulse      /* Pre-built animations */
```

## Questions to Ask

When starting a new section:

1. What's the content structure? (Text, images, video?)
2. Should it be static or interactive?
3. Does it need a different layout or design?
4. Mobile-first approach — how does it look on small screens?
5. Follows the brand aesthetic?
6. Performance implications?

## Common Patterns

### Responsive Layout
```css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-lg);
}

@media (max-width: 768px) {
  .container {
    grid-template-columns: 1fr;
    padding: var(--space-lg);
  }
}
```

### Text with Accent
```css
.text-accent {
  color: var(--color-text-secondary);
}

.text-accent strong {
  color: var(--color-primary);
  font-weight: var(--weight-bold);
}
```

### Button Styles
```css
.btn {
  padding: var(--space-lg) var(--space-xl);
  background: var(--color-primary);
  color: var(--color-bg-dark);
  font-family: var(--font-display);
  font-weight: var(--weight-bold);
  text-transform: uppercase;
  letter-spacing: var(--ls-wide);
  cursor: pointer;
  transition: all var(--duration-base) var(--easing-ease-out);
}

.btn:hover {
  background: var(--color-primary-light);
}
```

## Design Tokens Philosophy

Everything is a variable. This enables:
- ✅ Consistent design across the site
- ✅ Easy theme switching
- ✅ Quick style iterations
- ✅ No magic numbers
- ✅ Accessible sizing/spacing

Never hardcode values. Always use variables.

## Final Notes

- The brand is about **authentic underground culture**, not corporate events
- **Sound first** — everything serves the audio experience
- **Community over crowds** — intimate, curated events
- **Real over fake** — documentary photography, genuine moments
- **Slow and immersive** — not flashy, not trying too hard

Build with intention. Every pixel should serve the mission.
