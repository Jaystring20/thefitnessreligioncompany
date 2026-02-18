
# Replace the Fitness Religion Logo with the New Transparent Version

## What's Happening

You uploaded a new transparent Fitness Religion logo PNG. The project already has a `fitness-religion-logo-transparent.png` file that the Header and Footer use — but it needs to be replaced with your new upload. Additionally, three other places in the codebase still reference the older logo with a background (`fitness-religion-logo.png`) and should be updated to use the transparent version instead.

## Where the Logo Is Currently Used

| File | Logo Used | Action |
|---|---|---|
| `src/components/Header.tsx` | `fitness-religion-logo-transparent.png` | Replace file content with new upload |
| `src/components/Footer.tsx` | `fitness-religion-logo-transparent.png` | Replace file content with new upload |
| `src/components/PartnersBar.tsx` | `fitness-religion-logo.png` (old, with bg) | Switch import to transparent version |
| `src/pages/About.tsx` | `fitness-religion-logo.png` (old, with bg) | Switch import to transparent version |
| `src/pages/FitnessReligion.tsx` | `fitness-religion-logo.png` (old, with bg) | Switch import to transparent version |

## What Changes

### Step 1 — Replace the Asset File
Copy the newly uploaded image (`user-uploads://Fitness_religion_.pdf-2.png`) over the existing `src/assets/logos/fitness-religion-logo-transparent.png`. This single file replacement instantly updates the Header and Footer without any code changes.

### Step 2 — Update the Three Remaining Files
In `PartnersBar.tsx`, `About.tsx`, and `FitnessReligion.tsx`, change the import line from:
```ts
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo.png';
```
to:
```ts
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo-transparent.png';
```

No other code changes are needed — the `fitnessReligionLogo` variable name stays the same everywhere, so only the import path changes.

### Note on the PartnersBar
The PartnersBar currently applies `mixBlendMode: 'screen'` to the Fitness Religion logo entry specifically (to blend it against the dark background). With the new transparent PNG, this blend mode is no longer necessary since the logo already has a transparent background — so that inline style will be removed from the partners array entry.

## Files to Modify

| File | Change |
|---|---|
| `src/assets/logos/fitness-religion-logo-transparent.png` | Overwrite with newly uploaded logo PNG |
| `src/components/PartnersBar.tsx` | Update import to transparent version; remove `mixBlendMode: 'screen'` |
| `src/pages/About.tsx` | Update import to transparent version |
| `src/pages/FitnessReligion.tsx` | Update import to transparent version |
