

# Context-Aware Footer Copyright Text

## What Changes

The footer copyright line in the bottom bar already switches the logo based on the current page. The copyright text should follow the same logic:

- **Fitness Religion pages** (`/`, `/about`, `/contact`): "© 2026 Fitness Religion Company. All rights reserved."
- **M00VE Experience pages** (all other pages): "© 2026 2004 M00VE Experience by Fitness Religion."

## Technical Changes

### File: `src/components/Footer.tsx`

The existing `isFitnessReligionPage` boolean already detects which brand context we're in. We just use it to conditionally render the copyright text:

```
Current (hardcoded):
  © 2026 2004 M00VE Experience by Fitness Religion.

Updated (conditional):
  If Fitness Religion page → © 2026 Fitness Religion Company. All rights reserved.
  If M00VE page → © 2026 2004 M00VE Experience by Fitness Religion.
```

One line change in the bottom bar section — no other files affected.

