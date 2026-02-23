

# Include Gallery in Fitness Religion Pages

## What Changes

The `/gallery` route needs to be recognized as a Fitness Religion page so the footer displays the correct branding (Fitness Religion logo and copyright text).

## Technical Change

### File: `src/components/Footer.tsx` (line 19)

Update the `isFitnessReligionPage` check to include `/gallery`:

```
Current:
  const isFitnessReligionPage = ['/', '/about', '/contact'].includes(location.pathname);

Updated:
  const isFitnessReligionPage = ['/', '/about', '/contact', '/gallery'].includes(location.pathname);
```

This single change ensures:
- Footer logo switches to the Fitness Religion logo on the gallery page
- Copyright reads "Fitness Religion Company. All rights reserved." instead of the M00VE version

One line change, no other files affected.

