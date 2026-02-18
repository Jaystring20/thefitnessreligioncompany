
# Hero Overlay — Text-First Legibility Fix

## What the Screenshot Shows

The current overlay is `from-primary/92 via-primary/72 to-primary/95` — a top-to-bottom gradient. This creates a problem because:

- The **left and right columns** of the photo grid are almost fully visible (busy, distracting)
- The **centre column** has the least overlay, placing the quote text and CTA buttons directly on top of high-contrast photos (MC jumping, magenta outfit lady)
- Text legibility is compromised in the middle of the page, which is where all the important content lives

The user is right: the overlay must stay. The photos can be present but they need to be atmospheric, not distracting.

---

## The Fix: Layered Smart Overlay Strategy

Instead of a single top-to-bottom gradient, use **three stacked overlay layers**:

**Layer 1 — Centre-weighted solid overlay (strongest protection where text lives)**
Replace the current single gradient with a radial gradient that is darkest in the centre (where the text is) and slightly lighter at the extreme left/right edges:
```
bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,_hsl(220_15%_8%/0.88)_0%,_hsl(220_15%_8%/0.72)_100%)]
```
This means:
- Dead centre (headline, quote, CTAs, stats) = 88% dark overlay → text is always crisp
- Outer edges = 72% dark overlay → photos show at about 28% intensity → atmospheric, not raw

**Layer 2 — Vertical gradient (top and bottom protection)**
Keep a vertical `from-primary/95 via-transparent to-primary/95` to ensure the very top (where nav lives) and very bottom (where stats live) are fully protected.

**Layer 3 — Vignette (keep existing)**
The existing `radial-gradient(ellipse at center, transparent 30%, hsl(220 15% 8% / 0.55) 100%)` already darkens the four corners. Keep this unchanged.

---

## Result

| Zone | Before | After |
|---|---|---|
| Top strip (badge area) | 92% dark | 95% dark via vertical gradient ✓ |
| Headline "Fitness Is A Way Of Life" | 72% dark (centre via) | 88% dark via radial ✓ |
| Quote + CTA buttons | 72% dark, photos bleeding through | 88% dark → fully readable ✓ |
| Stats strip | Transitioning to 95% | 95% via bottom vertical gradient ✓ |
| Left/right outer columns | Only vignette | 72% from radial → photos show softly ✓ |

---

## Files Changed

**`src/pages/FitnessReligion.tsx`** — lines 67-72, the overlay div block:

Replace:
```jsx
{/* Cinematic overlay — reduced so photos are visible in center */}
<div className="absolute inset-0 bg-gradient-to-b from-primary/92 via-primary/72 to-primary/95 pointer-events-none" />
{/* Vignette edges — keep corners dark, center breathes */}
<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_hsl(220_15%_8%/0.55)_100%)] pointer-events-none" />
```

With:
```jsx
{/* Layer 1 — Radial: heaviest at centre where text lives, lighter at outer photo edges */}
<div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,_hsl(220_15%_8%/0.88)_0%,_hsl(220_15%_8%/0.70)_100%)] pointer-events-none" />
{/* Layer 2 — Vertical: seal top (nav) and bottom (stats) fully */}
<div className="absolute inset-0 bg-gradient-to-b from-primary/95 via-transparent to-primary/95 pointer-events-none" />
{/* Layer 3 — Corner vignette: keep existing */}
<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_hsl(220_15%_8%/0.55)_100%)] pointer-events-none" />
```

No changes to `src/index.css`. No changes to any other file.

---

## Why This Works

The three-layer approach is the industry standard for hero overlays on photography-heavy sites (Netflix, Equinox, Peloton all do this):

1. **Radial layer** — protects the centre text zone most aggressively (88%), lets the photo edges breathe (70%)
2. **Vertical gradient** — anchors the top and bottom of the page so nav and stats are never on raw photos
3. **Corner vignette** — existing, ensures the four corners don't draw attention away from centre content

The photos will be visible as a mood/atmosphere layer at the edges, exactly like a professional athletic brand, while every piece of text remains crisp and readable.
