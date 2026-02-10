

## Layout Adjustments for the Hero Section

Two changes to tighten up the hero layout on desktop:

### 1. Compact Countdown Timer (Single Line on Desktop)

Currently the countdown units are large boxes that can wrap. On desktop (md+), we'll make them smaller and more inline so all four units (DAYS : HRS : MIN : SEC) sit comfortably on one line.

**Changes in `src/index.css`:**
- Reduce the `md` breakpoint countdown-unit padding from `1.5rem 2rem` / `min-width: 100px` down to `1rem 1.25rem` / `min-width: 72px`
- Reduce countdown-number font size max from `3.5rem` to `2.5rem`
- Ensure `flex-wrap: nowrap` on desktop so they stay on one line

**Changes in `src/components/CountdownTimer.tsx`:**
- Add `md:flex-nowrap` to the timer flex container so it doesn't wrap on desktop
- Reduce gaps on desktop: change `md:gap-6` to `md:gap-3`

### 2. Reduce Spacing Between Grid and CTA Buttons

Currently the CTAs have `mt-12` (3rem margin-top) below the grid, and the grid itself has `min-h-[80vh]` which pushes things apart.

**Changes in `src/components/sections/HeroSection.tsx`:**
- Reduce `mt-12` on the CTA wrapper to `mt-6` to bring the buttons closer to the content above
- Reduce `mt-8` on the stats bar to `mt-4`
- Reduce the grid `min-h-[80vh]` to `min-h-[70vh]` to tighten vertical spacing
- Reduce `gap-8 lg:gap-12` on the grid to `gap-6 lg:gap-8`
- Reduce left column `space-y-6 lg:space-y-8` to `space-y-4 lg:space-y-6`

### Technical Summary

| File | What Changes |
|------|-------------|
| `src/index.css` | Smaller countdown units at `md` breakpoint, reduced font size |
| `src/components/CountdownTimer.tsx` | `md:flex-nowrap` and tighter gaps on desktop |
| `src/components/sections/HeroSection.tsx` | Reduced margins (`mt-12` to `mt-6`, `mt-8` to `mt-4`), tighter grid spacing, reduced `min-h` |

