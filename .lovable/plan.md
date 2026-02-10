
# Reposition Scroll Indicator & Remove DCH from PartnersBar

## What's Changing

### 1. Move Scroll Indicator Above "Powered By"
The bounce scroll indicator currently sits inside the `HeroSection`. It needs to be positioned so it appears directly above the "Powered By" line of the `PartnersBar`, visually centered on that dividing line.

**Approach**: Move the scroll indicator out of `HeroSection` and into `Index.tsx`, placed between `HeroSection` and `PartnersBar` as its own element. This way it sits naturally in the flow, right above the partners bar. It will have a negative bottom margin or relative positioning to tuck it close to the "Powered By" text.

### 2. Remove DCH Logo from PartnersBar
Remove the "Digital Creatives Hub" entry from the `partners` array in `PartnersBar.tsx`. DCH will still appear in the footer area (the existing footer credit line: "Strategy & Creative by Digital Creatives Hub").

## Technical Detail

### File 1: `src/components/sections/HeroSection.tsx`
- Remove the scroll indicator div (lines 213-218)

### File 2: `src/pages/Index.tsx`
- Add the scroll indicator between `<HeroSection />` and `<PartnersBar />`:
  - Centered div with `animate-bounce`, negative margin-bottom to overlap slightly with the PartnersBar
  - Same pill + dot design as current

### File 3: `src/components/PartnersBar.tsx`
- Remove the DCH entry (lines 22-26) from the `partners` array
- Remove the `dchLogo` import (line 4)
- Partners bar now shows 3 logos: Fitness Religion, QShelter, 2004 Estate
