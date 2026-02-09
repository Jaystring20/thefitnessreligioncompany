

# "THE 2004 M00VE" -- Energy Trail Text Animation

## What You'll Get
The headline text will have the same kind of glowing energy trail / motion streak effect you see on the runner in your reference image -- orange/gold light streaks radiating from the letters, giving a sense of explosive motion and power. This replaces the current underwhelming mask-reveal animations.

---

## Animation Effects

### 1. Energy Trail on "2004" (Primary Focus)
- Multiple layered `text-shadow` values in gold/orange tones that pulse and shift, creating a living glow around the numbers
- A repeating horizontal light streak that sweeps across every few seconds (enhanced version of existing sweep)
- CSS `::before` and `::after` pseudo-elements with motion-blurred duplicates of "2004" offset horizontally, simulating the speed-trail effect from the runner image

### 2. Motion Blur Ghosts on "M00VE"
- 2-3 semi-transparent copies of "M00VE" offset to the left with decreasing opacity (0.3, 0.15, 0.05), animated to shift slightly -- like the runner's afterimage trail
- The "00" in neon green gets its own pulsing glow effect

### 3. "THE" -- Subtle Energy Pulse
- Gentle pulsing `text-shadow` in white/silver tones to tie it into the energy theme without competing

### 4. Interactive Hover on Desktop
- On hover over the headline block, the energy trail intensifies -- shadows grow larger, light sweep speeds up, ghost copies spread wider
- Creates that "interactive" feeling you're after

### 5. Continuous Ambient Animation (Post-Entrance)
- After the initial entrance completes, a looping ambient animation keeps the text alive:
  - Slow pulsing glow (3-4s cycle)
  - Periodic light sweep (every 5s)
  - Subtle ghost-copy oscillation

---

## Animation Sequence

| Time | Element | Effect |
|------|---------|--------|
| 0.5s | "THE" | Mask reveal + glow fade-in |
| 0.9s | "2004" | Drop entrance, then energy trail ignites with expanding glow + streaks |
| 1.3s | "M00VE" | Mask reveal + motion-blur ghosts slide in from left |
| 2.0s+ | All text | Continuous ambient pulse, periodic sweeps |

---

## Technical Approach

### Files Modified

**`src/index.css`**
- New `@keyframes energyPulse` -- pulsing multi-layered `text-shadow` for the glow
- New `@keyframes motionGhost` -- horizontal oscillation for afterimage copies
- New `@keyframes glowIntensify` -- hover-triggered shadow expansion
- Enhanced `lightSweep` with faster repeat cycle
- New utility classes: `.text-energy-trail`, `.text-motion-ghost`, `.text-glow-pulse`

**`src/components/sections/HeroSection.tsx`**
- Wrap headline in a container with `group` class for hover interactions
- Add `::before`/`::after` pseudo-element styling via CSS classes on "2004" for motion streak ghosts
- Add 2 absolutely-positioned duplicate `<span>` elements behind "M00VE" with offset + blur for the afterimage trail
- Add hover state classes that intensify effects on desktop
- "THE" gets the subtle glow-pulse class

### CSS-Only Implementation
All effects are pure CSS (keyframes + text-shadow + pseudo-elements). No JavaScript animation libraries needed. This keeps performance smooth and avoids layout thrashing.

