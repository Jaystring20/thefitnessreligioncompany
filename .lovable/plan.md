
# Fix: Fitness Religion Logo — Blend Into Dark Header

## What's Wrong

The screenshot reveals two problems:
1. The `fitness-religion-logo-transparent.png` created in the last step is broken — it renders as a tiny grey checkered box (about 72x72px) in the top-left corner, barely visible
2. The original `fitness-religion-logo.png` has a solid white background, which would appear as a white rectangle on the dark transparent header

## The Fix — CSS `mix-blend-mode: screen`

No new image file is needed. The native CSS property `mix-blend-mode: screen` makes **white pixels in an image disappear on dark backgrounds** — it's the same technique used by Nike, Peloton, and Equinox to render white-background logos cleanly on dark hero headers.

How `screen` blend mode works:
- Dark/black pixels in the logo → become transparent (invisible)
- Mid-tone pixels → blend with the background
- White pixels → show as bright white (the logo art itself)
- Result: the Fitness Religion wordmark appears crisp white against the deep charcoal header, with zero white box artifact

## Changes Required

### `src/components/Header.tsx`

1. Revert the logo import back to the original working file: `fitness-religion-logo.png` (not the broken transparent version)
2. Add `mix-blend-mode: screen` to the logo `<img>` tag on the homepage — using inline style `style={{ mixBlendMode: 'screen' }}` since Tailwind's `mix-blend-screen` class achieves the same but inline ensures it's scoped only to the homepage logo
3. Increase the homepage logo size to `h-16 md:h-24` (from `h-14 md:h-20`) — now that there's no white box, the larger size will look bold and editorial against the hero

### What it looks like

```text
Before: [▪ tiny grey box]  Home  The Challenge  About ...
After:  [FITNESS RELIGION COMPANY wordmark, white, crisp]  Home  The Challenge  About ...
```

The scrolled state (when `isScrolled = true`) adds `bg-primary/95` to the header — the `screen` blend mode still works correctly because `primary` is Deep Charcoal (very dark), so white logo art remains fully visible.

## Mobile

On mobile the sheet drawer uses `bg-primary` (Deep Charcoal) — the logo is only shown in the header bar, not inside the drawer, so no additional changes needed there.

## Files to Modify

- **`src/components/Header.tsx`**: Update logo import → original PNG, add `mix-blend-mode: screen` inline style, increase size to `h-16 md:h-24`
