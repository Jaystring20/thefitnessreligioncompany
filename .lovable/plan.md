

# Redesign Footer -- Sophisticated & Standard Layout

## Current State
The footer is a simple 3-column grid (logo | nav links | copyright) that feels flat and minimal. It lacks visual hierarchy, structure, and the polish expected of a professional campaign site.

## New Design

The footer will be restructured into a multi-tier layout with clear sections and better visual hierarchy:

```text
+----------------------------------------------------------+
|  PARTNERS & SPONSORS (scrolling logos -- already exists)  |
+----------------------------------------------------------+
|                                                          |
|  [LOGO]              QUICK LINKS     GET INVOLVED        |
|  2004 M00VE          Home            Register Now        |
|  Experience          About           View Leaderboard    |
|                      Sponsors                            |
|  The movement that   Leaderboard     CONNECT             |
|  transforms lives.   Contact         info@...            |
|                                      Abuja, Nigeria      |
+----------------------------------------------------------+
|  Thin separator line                                     |
|  (c) 2026 ... Fitness Religion  |  Strategy by DCH      |
+----------------------------------------------------------+
```

### Structure Breakdown

**Top tier** -- Partners bar (no change, already exists)

**Main tier** -- 3-column grid on desktop, stacked on mobile:
- **Column 1 (Brand)**: Logo, short tagline ("The movement that transforms 2,004 lives"), and social placeholder text
- **Column 2 (Quick Links)**: Navigation links in a vertical list with the "QUICK LINKS" heading in muted gold
- **Column 3 (Get Involved + Connect)**: Two sub-sections -- CTA links (Register, Leaderboard) styled as accent-colored links, and a contact block with location

**Bottom bar** -- A slim copyright strip separated by a border line, with copyright left-aligned and "Strategy & Creative by DCH" right-aligned

### Responsive Behavior
- **Desktop (md+)**: 3-column grid
- **Mobile**: Single column, all content centered, sections stacked with spacing

## Files to Modify

| File | Change |
|------|--------|
| `src/components/Footer.tsx` | Complete restructure of the footer layout into a branded multi-section footer |

## Technical Details

- Keep `PartnersBar` import and placement at the top
- Keep `mooveLogo` import
- Use `font-display` for section headings ("QUICK LINKS", "GET INVOLVED") to match the brand's Anton font
- Use `text-secondary` for headings (Muted Gold)
- Use `text-accent` for CTA-style links (Neon Green)
- Navigation links remain `text-primary-foreground/60` with `hover:text-accent`
- Bottom bar uses a `border-t border-primary-foreground/10` separator
- All mobile content centered with `text-center md:text-left`
- Add `Register` to footer links since it's in the header nav but missing from the footer
