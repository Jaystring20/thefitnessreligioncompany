

## Problem

The milestone markers below the progress bar are **absolutely positioned** and Days 13 and 14 sit at `43%` and `47%` left — only 4% apart. Their labels overlap and look jumbled, especially on smaller screens. Day 30 at `100%` also clips off the right edge.

## Plan

**Refactor the milestone markers from absolute positioning to a clean spaced layout:**

1. **Replace absolute-positioned markers with a flex/grid row** beneath the progress bar. Three evenly-spaced columns, each with:
   - A connecting dot/line to the bar above
   - Day number (bold, secondary color)
   - Label text below

2. **Add generous vertical spacing** between the progress bar and the milestone labels (`mt-8` instead of `mt-4`), and between the milestones section and the CTA button below (`mb-16` instead of `mb-12`).

3. **Keep the progress bar as-is** — the animated gradient fill stays unchanged.

4. **Milestone dots** will be placed above each column using a small vertical line or dot, visually connecting to the bar at roughly the correct position, but the labels won't overlap since each gets its own column.

**File changed:** `src/components/sections/ChallengeBreakdownSection.tsx` — lines 160-177 (milestone markers block) replaced with a `flex justify-between` layout with proper padding and spacing.

