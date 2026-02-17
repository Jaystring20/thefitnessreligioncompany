
# Logo Switching: Fitness Religion on Home, 2004 M00VE on Challenge

## The Problem

The Header and Footer both hardcode the `2004-moove-logo.png` across the entire site. This means even on the Fitness Religion homepage (`/`), the 2004 M00VE logo appears — which is incorrect branding.

## What Changes

Both the **Header** and **Footer** need to detect which page the user is on and swap the logo accordingly:

- On `/` (Fitness Religion homepage) → show `fitness-religion-logo.png`
- On all other pages (`/challenge`, `/about`, `/sponsors`, etc.) → show `2004-moove-logo.png`

---

## Files to Modify

### 1. `src/components/Header.tsx`

Use the existing `useLocation()` hook (already imported) to detect the current path. When `location.pathname === '/'`, render the Fitness Religion logo; otherwise render the 2004 M00VE logo.

```tsx
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo.png';
import mooveLogo from '@/assets/logos/2004-moove-logo.png';

// Inside the component:
const isHomePage = location.pathname === '/';
const logoSrc = isHomePage ? fitnessReligionLogo : mooveLogo;
const logoAlt = isHomePage ? 'Fitness Religion Company' : '2004 M00VE Experience';
```

The `<img>` in the logo `<Link>` simply uses `logoSrc` and `logoAlt` dynamically.

### 2. `src/components/Footer.tsx`

Import `useLocation` from `react-router-dom` and apply the same conditional logic. Import both logos and swap based on the current pathname.

```tsx
import { useLocation } from 'react-router-dom';
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo.png';
import mooveLogo from '@/assets/logos/2004-moove-logo.png';

// Inside the component:
const location = useLocation();
const isHomePage = location.pathname === '/';
const logoSrc = isHomePage ? fitnessReligionLogo : mooveLogo;
const logoAlt = isHomePage ? 'Fitness Religion Company' : '2004 M00VE Experience';
```

---

## Result After Change

| Page | Header Logo | Footer Logo |
|------|-------------|-------------|
| `/` (Home) | Fitness Religion | Fitness Religion |
| `/challenge` | 2004 M00VE | 2004 M00VE |
| `/about` | 2004 M00VE | 2004 M00VE |
| `/sponsors` | 2004 M00VE | 2004 M00VE |
| `/leaderboard` | 2004 M00VE | 2004 M00VE |
| `/contact` | 2004 M00VE | 2004 M00VE |

---

## Technical Notes

- No new dependencies required — `useLocation` is already used in `Header.tsx`
- The Fitness Religion logo file already exists at `src/assets/logos/fitness-religion-logo.png`
- Logo sizing will be kept consistent — both logos use the same height classes (`h-10 md:h-14` in the header, `h-12 md:h-14` in the footer)
