

# Decouple "2004" from the Year 2004 / Digital Revolution Narrative

## Problem

Currently, two sections explicitly tie the number "2004" to the year 2004 and a "digital revolution" origin story. This weakens the brand by anchoring it to a debatable historical claim. The number should stand entirely on its own — a powerful, neutral daily minimum.

## Affected Files

### 1. `src/components/sections/ProblemSection.tsx`

The heaviest offender. Multiple references to rewrite:

- **Headline** (line 54): "Two Decades Ago, the World Changed." → Reframe around the universal problem of inactivity (no year reference)
- **Paragraph** (lines 59-61): "In 2004, a digital revolution began…" → Rewrite to describe the modern inactivity crisis without tying it to a specific year
- **Subheading** (line 72): "What We Lost in the Digital Age" → Something like "What We've Been Missing"
- **Pain point titles/descriptions** (lines 18-33): "Connected but Sedentary", "Screens Over Streets" — these are fine as general observations about modern life, but soften "blue light" reference (line 32) to be less tech-blame-focused
- **Callout block** (lines 112-113): "stepping out from behind the blue light" → reframe around proactive movement rather than anti-tech

### 2. `src/components/sections/SolutionSection.tsx`

- **Headline** (line 43): "2004 Wasn't Invented. It Was Discovered." — This is actually neutral and strong. Keep it.
- **Paragraph** (lines 46-47): "As our screens grew brighter, our worlds grew smaller." → Rewrite to focus on the question of minimum effort without the screen/digital framing

### 3. `src/components/sections/HeroSection.tsx`

- Line 141: "Reclaim your vitality" — This is fine and neutral. No change needed.

### 4. `src/pages/FitnessReligion.tsx`

- Line 654: "cultural reset" — neutral enough, no change needed.

## New Narrative Direction

Replace the "digital revolution of 2004" framing with a universal, timeless truth: **most people don't move enough — not because they lack willpower, but because they lack a floor**. The number 2004 is simply the answer to "what's the smallest meaningful daily commitment?" — discovered through community experience, not tied to any year.

## Files Changed

| File | Action |
|------|--------|
| `src/components/sections/ProblemSection.tsx` | Rewrite headline, intro paragraph, subheading, and callout to remove year/digital-revolution references |
| `src/components/sections/SolutionSection.tsx` | Rewrite intro paragraph to remove "screens grew brighter" framing |

