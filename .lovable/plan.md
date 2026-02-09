

# Hero Section Overhaul: Split-Layout M00VE Concept

## Overview
Completely restructure the hero section from a centered, full-background image layout to a **split-layout design** inspired by the Vital Fuel reference and the M00VE concept mockup. The left side features bold typography, countdown timer, and CTAs. The right side showcases a single prominent athlete image with motion/energy effects.

---

## Design Direction

### From the References:
- **Vital Fuel**: Dark background, text-left / image-right split, bold uppercase headline, orange CTA + outlined secondary CTA, trust badges at bottom
- **M00VE Concept (Hero_1.png)**: Athletic motion-blur imagery on the left, "THE 2004 M00VE EXPERIENCE" branding with the "OO" highlighted in green, architectural/geometric overlays, tagline "From Healthy Bodies to Resilient Legacies"

### New Hero Layout:
```text
+----------------------------------------------------------+
|  [Header stays as-is]                                    |
+----------------------------------------------------------+
|                         |                                |
|  [Lime badge pill]      |                                |
|                         |     [Athlete image - full      |
|  THE                    |      height, visible,          |
|  2004                   |      with subtle energy        |
|  M00VE                  |      trail effects via CSS]    |
|                         |                                |
|  "From Healthy Bodies   |                                |
|   to Resilient          |                                |
|   Legacies"             |                                |
|                         |                                |
|  [Countdown Timer]      |                                |
|                         |                                |
|  [JOIN NOW] [LEARN MORE]|                                |
|                         |                                |
|  10K+ | 30 Days | FREE  |                                |
|                         |                                |
+----------------------------------------------------------+
|  [Partners Bar logos]                                    |
+----------------------------------------------------------+
```

---

## Technical Changes

### File: `src/components/sections/HeroSection.tsx` -- Full Rewrite

**Structure changes:**
- Replace `text-center` full-width layout with a `grid grid-cols-1 lg:grid-cols-2` split
- **Left column**: All text content, badge, headline, subtitle, countdown, dual CTAs, stats bar -- all left-aligned
- **Right column**: Single athlete image (`marathonHero1`) displayed prominently at near-full opacity with CSS energy trail effect (using `::after` pseudo-element with a coral/orange gradient blur behind the athlete)
- Remove the 3-image grid background approach
- Keep the dark teal base background (`event-hero-bg`)
- Remove or simplify the floating orbs (keep one subtle one)
- Add staggered entrance animations on all left-column elements
- Add a subtle slide-in-from-right animation on the athlete image

**Headline treatment:**
- "THE" in white, smaller weight
- "2004" in coral/orange (`text-secondary`), massive size
- "M00VE" in white with the "00" in lime green (`text-accent`)
- Left-aligned, not centered
- Subtitle: "From Healthy Bodies to Resilient Legacies" -- italic, lighter weight

**Dual CTA buttons:**
- Primary: "JOIN THE MOVEMENT" -- solid coral/orange, rounded-full pill shape
- Secondary: "EXPLORE THE CHALLENGE" -- outlined white border, transparent bg

**Stats bar:**
- Horizontal row below CTAs with icon + stat pairs, left-aligned

**2004 Principle Cards:**
- Move BELOW the hero as a separate strip, or remove from hero entirely (they clutter the split layout)
- Keep them as a horizontal bar just below the hero fold

**Partners Bar:**
- Already exists as `PartnersBar.tsx`, integrate it right after the hero section in `Index.tsx` if not already there

### File: `src/index.css` -- Minor Additions

- Add `.hero-energy-trail` class for the CSS energy/motion effect behind the athlete image (a blurred coral gradient pseudo-element)
- Add `.hero-split` utility for the split-layout grid

### File: `src/pages/Index.tsx` -- Add PartnersBar

- Import and place `PartnersBar` directly after the hero section

---

## Animation Sequence (Staggered Entry)

| Delay | Element |
|-------|---------|
| 0.0s | Badge pill bounces in |
| 0.2s | "THE" slides from left |
| 0.4s | "2004" scales in |
| 0.6s | "M00VE" slides from left |
| 0.8s | Subtitle fades in |
| 1.0s | Countdown timer fades up |
| 1.2s | CTA buttons fade up |
| 1.4s | Stats bar fades in |
| 0.3s | Athlete image slides in from right |

---

## Files Modified

| File | Action |
|------|--------|
| `src/components/sections/HeroSection.tsx` | Full rewrite to split layout |
| `src/index.css` | Add hero-energy-trail + hero-split utilities |
| `src/pages/Index.tsx` | Add PartnersBar after hero |

---

## Expected Outcome
- Clean, professional split-layout hero matching premium fitness event standards
- Athlete imagery fully visible without overlays
- Bold left-aligned typography with the M00VE branding (OO in green)
- Dual CTAs for conversion
- Countdown timer creating urgency
- Partner logos as trust signals below the fold
- Heavy staggered animations on page load

