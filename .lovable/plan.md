

## Revamp Partners Bar into a Scrolling Sponsor Slider

### What Changes

The current static "Powered By" bar with 3 logos will be transformed into a continuously scrolling logo slider labeled **"Our Partners & Sponsors"**, featuring 8 logos total. The Fitness Religion logo will be replaced with the new, more legible version.

### New Logos to Add (7 total, replacing 1)

| Logo | Source | Format |
|------|--------|--------|
| Fitness Religion (NEW) | Extracted from PDF | Replaces existing |
| Rango Restaurant | Uploaded JPEG | New addition |
| Infuse | Uploaded JPG | New addition |
| EHA Clinics | Extracted from PDF | New addition |
| Novare Fitness Club | Extracted from PDF | New addition |
| Liquid Black | Extracted from PDF | New addition |
| QShelter | Already exists | Keep |
| 2004 Estate | Already exists | Keep |

### Slider Behavior

- Infinite horizontal scroll using CSS animation (no extra library needed)
- Logos duplicated in the markup so the scroll loops seamlessly
- Smooth, slow auto-scroll from right to left
- Pauses on hover so users can see a logo clearly
- Responsive: works on both mobile and desktop

### Label Change

"Powered By" will be changed to **"Our Partners & Sponsors"** -- appropriate for the growing list of brands.

### Technical Details

**Files to copy (new logo assets to `src/assets/logos/`):**
- `parsed-documents://.../Fitness_religion.pdf/images/img_p0_1.jpg` -> `src/assets/logos/fitness-religion-logo.jpg` (overwrite existing)
- `user-uploads://Rango_Restaurant_Rooftop_Lounge.jpeg` -> `src/assets/logos/rango-logo.jpeg`
- `user-uploads://Infuse_Logo.jpg` -> `src/assets/logos/infuse-logo.jpg`
- `parsed-documents://.../EHACLINICS_1.pdf/images/img_p0_1.jpg` -> `src/assets/logos/eha-clinics-logo.jpg`
- `parsed-documents://.../Novare_Fitness.pdf/images/img_p0_1.jpg` -> `src/assets/logos/novare-fitness-logo.jpg`
- `parsed-documents://.../Liquid_Black_logo.pdf/images/page_1.jpg` -> `src/assets/logos/liquid-black-logo.jpg`

**File: `src/components/PartnersBar.tsx`**
- Update the partners array to include all 8 logos
- Replace the static flex layout with a scrolling slider container
- Duplicate the logo list for seamless infinite loop
- Change "Powered By" text to "Our Partners & Sponsors"
- Add `brightness` / `grayscale` filter on logos with hover to show full color (premium look on dark bg)

**File: `src/index.css`**
- Add a `@keyframes scroll` animation for the horizontal auto-scroll
- Add `.partners-slider` styles: `overflow: hidden`, the animation on the inner track, and `pause on hover`

No changes needed to `Index.tsx` or `Sponsors.tsx` since they already import and use `PartnersBar`.

