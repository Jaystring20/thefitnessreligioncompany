
# Update Instagram URLs on the About Page

## What the User Provided

The user shared the Instagram share link for Fitness Religion:
`https://www.instagram.com/fitnessreligionng?igsh=OHNlZWpyMG1iYTNr`

The same URL appears for both entries — this is a copy-paste duplication. The Novare community account (`@novarefitnesscommunity`) has a different handle so we keep its URL as `https://www.instagram.com/novarefitnesscommunity` (we can add its share link if provided later).

## What Changes

Only **one file** needs a small update: `src/pages/AboutFitnessReligion.tsx`

### 3 URL values to update

| Location | Current value | New value |
|---|---|---|
| `instagramAccounts[0].url` (Fitness Religion card) | `https://www.instagram.com/fitnessreligionng` | `https://www.instagram.com/fitnessreligionng?igsh=OHNlZWpyMG1iYTNr` |
| Instagram embed `data-instgrm-permalink` (Founding Partner section) | `https://www.instagram.com/fitnessreligionng/` | `https://www.instagram.com/fitnessreligionng?igsh=OHNlZWpyMG1iYTNr` |
| Founding Partner "follow" anchor `href` | `https://www.instagram.com/fitnessreligionng/` | `https://www.instagram.com/fitnessreligionng?igsh=OHNlZWpyMG1iYTNr` |

The Novare community card URL remains `https://www.instagram.com/novarefitnesscommunity` since the user only shared one unique link.

## No structural changes needed
This is purely a URL swap — the layout, styling, and all other content stays exactly the same.

## Note on the Instagram embed
The `data-instgrm-permalink` currently points to the Fitness Religion profile page. Once the user shares a specific Coach Graham **post** URL (e.g. `https://www.instagram.com/p/XXXXXXXXX/`), that one line can be updated to show the actual video post embed instead of the profile.
