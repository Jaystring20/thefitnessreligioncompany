

# Prioritize Headline Sponsors in Partners Bar

## What Changes

The Partners & Sponsors slider will be updated to visually distinguish the three headline partners from the rest:

1. **Reorder**: QShelter, 2004 Estate, and Fitness Religion will appear first in the list
2. **Larger Logos**: These three will have bigger logos (h-20 / md:h-24, max-w-[200px]) compared to the standard partners (h-14 / md:h-16, max-w-[160px])

## Technical Details

### File: `src/components/PartnersBar.tsx`

| Change | Detail |
|--------|--------|
| Reorder array | Move QShelter, 2004 Estate, and Fitness Religion to positions 1-3 |
| Add `headline` flag | Add a boolean `headline: true` property to those three partners |
| Conditional sizing | Use the `headline` flag to apply larger classes: `h-20 md:h-24 max-w-[200px] md:max-w-[220px]` for headline sponsors vs the current `h-14 md:h-16 max-w-[160px]` for others |

The updated partners array order will be:
1. QShelter (headline)
2. 2004 Estate (headline)
3. Fitness Religion (headline)
4. Rango Restaurant
5. Infuse
6. EHA Clinics
7. Novare Fitness Club
8. Liquid Black
9. Digital Creatives Hub

