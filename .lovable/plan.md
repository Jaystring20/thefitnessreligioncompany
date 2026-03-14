

## Plan: Add Smooth Scroll to CTA Anchor Links

### Approach
The simplest and most maintainable fix: add `scroll-smooth` to the `<html>` element via CSS. This makes all anchor links (`<a href="#section">`) automatically smooth-scroll without touching any component files.

### Change

| File | Change |
|------|--------|
| `src/index.css` | Add `scroll-behavior: smooth` to the `html` selector in the `@layer base` block |

This single CSS line handles all `#anchor` links across the entire app — no JavaScript changes needed.

