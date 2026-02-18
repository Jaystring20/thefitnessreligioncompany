
# Fix: FinalCTASection — Softer Background Overlay Balance

## The Problem

The current background setup in `FinalCTASection.tsx` has two issues causing the high-contrast clash:

1. **Overlay is too opaque**: `bg-primary/88` means the deep charcoal layer is at 88% opacity — nearly fully blocking the community photo. This creates a stark, flat dark surface that fights with the foreground text instead of complementing it.

2. **Radial glow accents**: The two radial gradients (neon green at top, gold at bottom) add additional contrast layers on top of the already heavy overlay, creating a busy, high-tension background.

## The Fix

Reduce the overlay from `bg-primary/88` → `bg-primary/75`, letting the community photo breathe through subtly. This creates a **cinematic depth** — the photo provides atmospheric texture, while the overlay still keeps all text fully legible.

Also soften the radial accents slightly so they blend more gently:
- Top green glow: `0.05` opacity → `0.04`
- Bottom gold glow: `0.07` opacity → `0.05`

## Also Fixed

The selected element's text shows **"30-Day Challenge"** still appearing in the `InlineRegistrationForm` terms checkbox label. Even though `InlineRegistrationForm.tsx` was updated in the last pass, the form rendered in this section is still showing the old text — this will be corrected as part of this fix.

## File to Modify

- **`src/components/sections/FinalCTASection.tsx`** — line 94:
  - `bg-primary/88` → `bg-primary/75`
  - Soften the two radial gradient opacities

## Visual Result

```text
Before: Near-black wall (88% charcoal) fighting the text
After:  Deep atmospheric charcoal (75%) with the community photo 
        visible as a soft cinematic texture underneath — text 
        remains fully legible, background feels alive not flat
```

The 13% reduction in overlay opacity is enough to reveal the photo's movement and energy without compromising any text contrast ratios.
