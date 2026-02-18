
# Homepage Hero: Cinematic Photo Integration + Smooth Entrance Overhaul

## What's Being Changed and Why

The current FitnessReligion homepage hero (`src/pages/FitnessReligion.tsx`) has real community photos in the background as a 3×2 grid — but they're nearly invisible behind a `bg-primary/95` overlay (95% dark!). The photos are practically black. Additionally, the entrance animations use generic `animate-fade-in` / `animate-slide-up` classes with simple stagger delays — no directional drama, no energy, no sense of athletic power.

The user said: "not much bouncing, nothing that alters the smooth flow, the pictures in the hero background should be well integrated, not too long to load, and the site should be smooth."

This plan addresses all four concerns precisely.

---

## The Four Problems to Fix

| Problem | Root Cause | Fix |
|---|---|---|
| Background photos invisible | `bg-primary/95` overlay is 95% opaque | Reduce overlay strategically, let photos breathe |
| Photos all look the same | Static 3×2 grid with identical treatment | Add subtle staggered Ken Burns pan per cell |
| Animations feel generic | `animate-fade-in` / `animate-slide-up` — same direction, same speed | Replace with smooth directional reveals, no bounce |
| Load performance | All 6 images load eagerly, no priority | Add `loading="lazy"` to non-critical images, eager for first visible |

---

## The New Hero Animation Philosophy

**Rule: Elegance over explosion. Power through stillness.**

- No bouncing. Zero elastic overshoot.
- No screen shakes on the homepage. That stays on the Challenge page.
- All entrances use `ease-out` cubic-bezier — fast start, smooth settle.
- Photos shift slowly beneath the content via Ken Burns (`scale(1.08) → scale(1)` over 12s).
- Text elements come from different directions: badge from top, headline from left, quote from right, CTAs from bottom — creating a sense of cinematic depth.
- The entire sequence completes in under 1.8 seconds.

---

## Detailed Changes

### `src/pages/FitnessReligion.tsx` — HeroSection

**Background Photo Grid:**
- Reduce the dark overlay from `from-primary/95 via-primary/85` → `from-primary/90 via-primary/70 to-primary/95`
- This lets the grid photos show through at ~25-30% in the center of the screen, giving a real "immersive photo backdrop" feel
- Each grid cell gets its own slow Ken Burns pan animation using inline `animationDelay` on the `img` — staggered by 0-3s so cells shift at slightly different rates
- Add `loading="eager"` to the first two visible photos (top row), `loading="lazy"` to the bottom row to improve perceived load time

**New entrance animation classes on hero elements:**

| Element | Current | New |
|---|---|---|
| Badge pill | `animate-fade-in animate-stagger-1` | `fr-hero-badge` — drops from top (translateY(-20px) → 0), 0.3s |
| Headline | `animate-slide-up animate-stagger-2` | `fr-hero-headline` — slides from left (translateX(-40px) → 0) + fade, 0.5s |
| "Way Of Life." shimmer span | Inline shimmer animation | Keep shimmer, add 0.1s initial opacity 0 → 1 delay |
| Rule line | `animate-fade-in animate-stagger-2` | `fr-hero-rule` — scales in from center (scaleX(0) → 1), 0.6s |
| Sub-headline quote | `animate-fade-in animate-stagger-3` | `fr-hero-sub` — slides from right (translateX(30px) → 0) + fade, 0.7s |
| CTA buttons | `animate-fade-in animate-stagger-4` | `fr-hero-cta` — rises from bottom (translateY(24px) → 0) + fade, 0.9s |
| Stats strip | `animate-fade-in animate-stagger-5` | `fr-hero-stats` — fades in with a very gentle rise, 1.1s |

**Scroll indicator:** Remove the `animate-bounce` class. Replace with a CSS `@keyframes frScrollPulse` — a soft vertical oscillation of 6px amplitude over 2s, infinite. Much smoother.

**Geometric accents:** The current `animate-float-slow` (10s) and `animate-float-delayed` (6s) drift both use a `rotate(2deg)` which gives a slight wobble. These are fine — keep them unchanged.

---

### `src/index.css` — New Keyframes and Classes

Add 6 new classes under `@layer utilities`:

```css
/* FR Homepage Hero — smooth directional entrances */

@keyframes frDropIn {
  from { opacity: 0; transform: translateY(-20px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes frSlideFromLeft {
  from { opacity: 0; transform: translateX(-40px); }
  to   { opacity: 1; transform: translateX(0); }
}

@keyframes frSlideFromRight {
  from { opacity: 0; transform: translateX(30px); }
  to   { opacity: 1; transform: translateX(0); }
}

@keyframes frScaleRule {
  from { opacity: 0; transform: scaleX(0); }
  to   { opacity: 1; transform: scaleX(1); }
}

@keyframes frRiseUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes frScrollPulse {
  0%, 100% { transform: translateY(0px); opacity: 0.6; }
  50%       { transform: translateY(6px); opacity: 1; }
}

/* Ken Burns slow pan for background grid cells */
@keyframes kenBurns {
  0%   { transform: scale(1.08) translate(0px, 0px); }
  100% { transform: scale(1) translate(-4px, -4px); }
}

/* Applied classes */
.fr-hero-badge    { animation: frDropIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both; }
.fr-hero-headline { animation: frSlideFromLeft 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.35s both; }
.fr-hero-rule     { animation: frScaleRule 0.5s ease-out 0.55s both; transform-origin: center; }
.fr-hero-sub      { animation: frSlideFromRight 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.65s both; }
.fr-hero-cta      { animation: frRiseUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.85s both; }
.fr-hero-stats    { animation: frRiseUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) 1.1s both; }
.fr-scroll-pill   { animation: frScrollPulse 2s ease-in-out infinite; }

/* Ken Burns on background grid images */
.fr-hero-bg-img {
  animation: kenBurns 12s ease-out forwards;
  will-change: transform;
}
```

Note: Using `animation-fill-mode: both` (`both` shorthand) means elements start invisible and stay in their final state — no flash of invisible content, no reset after animation ends. This is cleaner than `forwards` + `opacity: 0` separately.

**Ken Burns variants** — 6 cells each get slightly different pan directions and durations for a natural living background:

```css
.fr-hero-bg-img-0 { animation: kenBurns 14s ease-out forwards; animation-delay: 0s; }
.fr-hero-bg-img-1 { animation: kenBurnsAlt 16s ease-out forwards; animation-delay: 0.3s; }
.fr-hero-bg-img-2 { animation: kenBurns 12s ease-out forwards; animation-delay: 0.6s; }
.fr-hero-bg-img-3 { animation: kenBurnsAlt 18s ease-out forwards; animation-delay: 0.2s; }
.fr-hero-bg-img-4 { animation: kenBurns 15s ease-out forwards; animation-delay: 0.5s; }
.fr-hero-bg-img-5 { animation: kenBurnsAlt 13s ease-out forwards; animation-delay: 0.1s; }
```

Two kenBurns variants (one panning slightly left-down, one right-up) so cells feel like they're breathing independently.

---

## Animation Timeline (Full Sequence, Under 2 Seconds)

```text
0.00s  → Page loads. Background photos begin slow Ken Burns pan (12-18s, invisible)
0.20s  → Badge pill drops from top — smooth, no bounce
0.35s  → Headline slides from left — clean, purposeful
0.55s  → Rule line scales from center — editorial punctuation
0.65s  → Sub-headline slides from right — cinematic counter-direction
0.85s  → CTA buttons rise from bottom
1.10s  → Stats strip fades up gently
∞      → Background continues Ken Burns pan. Scroll indicator pulses softly.
```

Compare to the current stagger system which fires all elements in the same upward direction at 0.1s / 0.2s / 0.3s / 0.4s / 0.5s intervals — indistinguishable from each other.

---

## What Does NOT Change

- The Challenge page hero (`HeroSection.tsx`) — the karaoke ball, screen shake, countdown — that stays exactly as-is
- The Partners Bar, Stats Section, About Teaser, Quote, Mission — untouched
- The Community Section infinite gallery — untouched
- The scroll indicator physical appearance — just the animation class changes
- All existing CSS keyframes (`cascadeBounce`, `heroRise`, etc.) — kept intact

---

## Files Changed

| File | What Changes |
|---|---|
| `src/pages/FitnessReligion.tsx` | HeroSection: overlay opacity, photo `loading` attrs, Ken Burns classes on imgs, replace `animate-fade-in`/`animate-slide-up` stagger classes with `fr-hero-*`, scroll indicator class |
| `src/index.css` | Add 8 new keyframes (`frDropIn`, `frSlideFromLeft`, `frSlideFromRight`, `frScaleRule`, `frRiseUp`, `frScrollPulse`, `kenBurns`, `kenBurnsAlt`) + 12 applied classes |

Total: 2 files. Zero new dependencies. Zero performance impact — all CSS-only, `will-change: transform` on background images for GPU acceleration.
