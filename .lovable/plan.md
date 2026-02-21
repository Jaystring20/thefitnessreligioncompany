
# Fix Fitness & Lifestyle Card Image

## What's Changing

Replace the current `communityDancerImg` (community-dancer.jpg) on the Fitness & Lifestyle card with `communityCrewImg` (community-crew.jpg) -- a group/crew shot that shows faces clearly. The image position will be set to `object-top` so the upper portion with faces is prioritized in the crop.

## Implementation

**File:** `src/pages/FitnessReligion.tsx`

1. Change the `img` property on the Fitness & Lifestyle theme from `communityDancerImg` to `communityCrewImg` (already imported on line 18)
2. Change `imgPosition` from `'object-center'` to `'object-top'` so faces in the upper portion of the photo are visible

## Files Changed

| File | Change |
|---|---|
| `src/pages/FitnessReligion.tsx` | Swap Lifestyle card image to `communityCrewImg` with `object-top` positioning |
