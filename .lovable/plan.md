

# Brand Overhaul: Neon Green to Energetic Orange + New Logo

## What's Changing

Based on the Fitness Religion Brand Guide and Color Comparison documents, this overhaul replaces the Neon Green (#00FF00) accent color with Energetic Orange (#FF5E00) across the entire design system, and swaps in the new orange-accented logo.

---

## 1. New Logo

Copy the uploaded `Fitness_Religion_Logo.png` to `src/assets/logos/fitness-religion-logo-new.png` (overwriting the old one). This logo is already used in the Header and Footer via that import path, so no import changes are needed in those files.

Also copy to `src/assets/logos/fitness-religion-logo-transparent.png` (used in PartnersBar, FitnessReligion.tsx, and About.tsx).

**Files affected:** 0 code files — just asset replacement.

---

## 2. CSS Variables — The Core Color Swap

In `src/index.css`, change the accent color from Neon Green to Energetic Orange:

| Variable | Current (Neon Green) | New (Energetic Orange) |
|---|---|---|
| `--accent` (light) | `120 100% 50%` | `22 100% 50%` |
| `--accent` (dark) | `120 100% 50%` | `22 100% 50%` |
| `--ring` (light) | `120 100% 50%` | `22 100% 50%` |
| `--ring` (dark) | `120 100% 50%` | `22 100% 50%` |
| `--gradient-accent` | `hsl(120 100% 50%) → hsl(120 90% 40%)` | `hsl(22 100% 50%) → hsl(22 90% 40%)` |

Update the design system comment from "Neon Green (Voltage)" to "Energetic Orange (Action)".

---

## 3. Hardcoded HSL References in index.css

Every hardcoded `hsl(120 100% 50%)` in index.css needs to become `hsl(22 100% 50%)`. There are approximately 20 instances across:

- `.btn-hero` box-shadow (lines 183, 189)
- Bouncing ball gradient (line 745-749)
- `.hover-glow` box-shadow (line 964)
- `.geo-accent-green` border (line 980)
- `.countdown-unit:hover` border (line 1015)
- Partner value color (line 1044)
- `.text-neon` color (line 1131)
- `.bg-neon` background (line 1135)
- `.gradient-neon-cta` gradient (lines 1158-1159)
- Energy orb gradient (lines 1191, 1209)

All `hsl(120 ...)` values become `hsl(22 ...)` with matching lightness/saturation adjustments:
- `120 100% 50%` → `22 100% 50%`
- `120 100% 70%` → `22 100% 70%`
- `120 90% 40%` → `22 90% 40%`
- `120 80% 35%` → `22 80% 35%`
- `120 90% 42%` → `22 90% 42%`

---

## 4. No Component File Changes Needed

Because the component files (HeroSection, HowItWorksSection, ActivitiesSection, Footer, etc.) all reference `text-accent`, `bg-accent`, `border-accent` via Tailwind — which reads from the CSS variable — they will automatically pick up the orange color. No TSX files need color changes.

---

## Summary of Files Changed

| File | Change |
|---|---|
| `src/assets/logos/fitness-religion-logo-new.png` | Replace with uploaded orange logo |
| `src/assets/logos/fitness-religion-logo-transparent.png` | Replace with uploaded orange logo |
| `src/index.css` | Swap all `120 100% 50%` → `22 100% 50%`, update comments, update ~20 hardcoded HSL values |

Total: 1 code file + 2 asset replacements. Every `text-accent`, `bg-accent`, `border-accent` usage across 36+ component files automatically inherits the new orange.

---

## What This Achieves

- All CTAs, badges, highlights, glows, and accent borders shift from neon green to energetic orange
- The logo in the header, footer, partners bar, and about pages shows the new orange-accented mark
- The brand guide's "Do's and Don'ts" rule — "Don't use neon green" — is fully satisfied
- The design system comments are updated to reflect the new palette terminology

