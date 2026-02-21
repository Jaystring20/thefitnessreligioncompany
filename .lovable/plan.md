

# Remove Circle Shape from Fitness Religion Homepage Hero

## What's Changing

Remove the decorative circle border shape visible in the bottom-left area of the Fitness Religion homepage hero section. This is a purely decorative geometric accent with no functionality.

## Implementation

**File:** `src/pages/FitnessReligion.tsx`

Remove line 78 which renders the circle:
```
<div className="absolute bottom-[10%] left-[3%] w-48 h-48 border border-accent/8 rounded-full animate-float-delayed pointer-events-none" />
```

The rectangular geometric accent (top-right) and the vertical line accent will remain as they are more subtle and don't overlap with content.

## Files Changed

| File | Change |
|---|---|
| `src/pages/FitnessReligion.tsx` | Remove the `rounded-full` geometric circle accent (1 line) |

