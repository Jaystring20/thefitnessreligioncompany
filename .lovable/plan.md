

# Show Fitness Religion Logo on Auth and Community Pages

## What's Happening Now
The Header and Footer use a route-based check to decide which logo to display. Currently, the Fitness Religion logo shows on `/`, `/about`, `/contact`, `/gallery`, `/community`, and `/community/*` routes. The `/auth` page is **not** in this list, so it falls back to the M00VE logo in the header and footer.

The Auth page itself already has the Fitness Religion logo in its body content, but the surrounding header/footer branding is inconsistent.

## Changes

### 1. Add `/auth` to the Fitness Religion routes (Header + Footer)
Update the `isFitnessReligionPage` check in both `src/components/Header.tsx` and `src/components/Footer.tsx` to include `/auth`:

**Before:**
```
['/', '/about', '/contact', '/gallery', '/community']
```

**After:**
```
['/', '/about', '/contact', '/gallery', '/community', '/auth']
```

This ensures the Fitness Religion logo appears in the header and footer when users are on the login/signup page, creating a consistent brand experience from community browsing through account creation.

### Files to Modify
- `src/components/Header.tsx` -- add `'/auth'` to the route array (line 51)
- `src/components/Footer.tsx` -- add `'/auth'` to the route array (line 20)

### No other changes needed
The Auth page body already displays the Fitness Religion logo prominently. This fix simply aligns the header and footer to match.
