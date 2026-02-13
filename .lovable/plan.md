
# Fix Tablet Responsiveness

## Problems Identified
- The hero section uses `lg:grid-cols-2` (1024px), so tablets (768-1023px) get the mobile single-column stack -- but with oversized typography that causes awkward spacing and content being pushed far down
- "EXPERIENCE" text appears cut off or hidden on tablet
- Large empty gaps between the headline, subtitle, countdown, and the athlete image
- The grid switches too late -- tablet has enough horizontal space for a two-column layout
- Other sections also need consistent tablet spacing

## Solution

### 1. Enable Two-Column Layout at `md` Breakpoint (768px)
Change the hero grid from `lg:grid-cols-2` to `md:grid-cols-2` so tablets get the side-by-side layout instead of a stretched single-column stack. This is the biggest fix -- tablet screens are wide enough to display text + image side by side.

### 2. Add a Tablet-Specific Font Size Step for Headlines
The `.headline-massive` clamp jumps from small to huge. Add an intermediate size so on tablet, the headline fits without overflowing or leaving massive gaps. Adjust from `clamp(2.4rem, 10vw, 8rem)` to `clamp(2.4rem, 8vw, 8rem)` which scales more gradually.

### 3. Fix Content Centering and Alignment at `md`
- Change `text-center lg:text-left` to `text-center md:text-left` for the left column
- Change `mx-auto lg:mx-0` to `mx-auto md:mx-0` for badge, subtitle
- Change `justify-center lg:justify-end` to `justify-center md:justify-end` for the image column
- Adjust CTA buttons: `w-full sm:w-auto` stays the same (buttons are already auto-width on tablet)

### 4. Reduce Image Max-Width on Tablet
Cap the image at a smaller max-width on tablet (`md:max-w-sm lg:max-w-xl`) so it doesn't dominate the viewport when displayed side-by-side.

### 5. Adjust Section Padding for Tablet
Update `section-container` and hero-specific padding to use `md:py-20` instead of jumping from small padding to `md:py-24`.

## Files to Modify

| File | Change |
|------|--------|
| `src/components/sections/HeroSection.tsx` | Switch grid, alignment, and image classes from `lg:` to `md:` breakpoints; reduce image max-width at `md` |
| `src/index.css` | Adjust `.headline-massive` clamp for smoother tablet scaling |

## Technical Details

Key class changes in HeroSection.tsx:
- Grid: `grid-cols-1 lg:grid-cols-2` becomes `grid-cols-1 md:grid-cols-2`
- Text alignment: `text-center lg:text-left` becomes `text-center md:text-left`
- Badge margin: `mx-auto lg:mx-0` becomes `mx-auto md:mx-0`
- Subtitle max-width: `md:max-w-md` stays but alignment changes to `mx-auto md:mx-0`
- Image container: `justify-center lg:justify-end` becomes `justify-center md:justify-end`
- Image sizing: `max-w-lg lg:max-w-xl` becomes `max-w-xs md:max-w-sm lg:max-w-xl`
- Min-height: `min-h-[60vh] lg:min-h-[70vh]` becomes `min-h-[60vh] md:min-h-[70vh]`

CSS headline change:
- From: `font-size: clamp(2.4rem, 10vw, 8rem)`
- To: `font-size: clamp(2.4rem, 7vw, 8rem)` for smoother scaling on mid-width screens
