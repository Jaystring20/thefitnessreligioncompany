

# Visual Style Framework Overhaul: High-Octane Urban Performance

## Overview
A complete visual foundation overhaul based on the two uploaded design guidelines: the **TFRC Website Style Guide** ("High-Octane Urban Performance") and the **2004 M00VE Design Guidelines v2**. The funnel arrangement and content structure stay intact -- only the visual "skin" changes.

---

## New Color System (from Design Guidelines v2)

The documents specify a 4-color palette replacing the current Teal/Coral/Lime system:

| Role | Current | New | Usage |
|------|---------|-----|-------|
| **Base / Night** | Deep Teal (hsl 200 55% 18%) | **Deep Charcoal** (~hsl 220 15% 8%) | All dark backgrounds, hero, nav, footer |
| **Primary Accent / Voltage** | Lime Green (accent) | **Neon Green** (~hsl 120 100% 50%) | CTAs, highlights, progress, key numbers, action words |
| **Secondary Accent / Heat** | Coral/Orange (secondary) | **Muted Gold / Sand Yellow** (~hsl 42 70% 55%) | Primary headlines, premium elements, badges, urgency |
| **Clarity** | White | **Off-White** (~hsl 40 20% 92%) | Secondary text, architectural lines, body copy |

---

## Typography Updates

From the guidelines: "Headlines: Ultra-Bold Sans-Serif (Italicized). All Caps. Use Muted Gold for primary emphasis and Neon Green for action words."

- **Display font**: Keep Anton but add italic styling to headlines
- **Body font**: Keep Inter (clean sans-serif, matches guidelines)
- **Numeric**: Tabular/mono-like for countdown timers and stats
- Headlines use **Muted Gold** as default color with **Neon Green** for action/energy words
- The "00" in M00VE stays highlighted but in **Neon Green** (matches "Action" color)

---

## Photography & Texture Direction

From guidelines: "Chiaroscuro lighting -- strong shadows and bright highlights. Urban textures like concrete grit and blueprint grids as overlays."

- Hero images: Keep high visibility (75-80% opacity) as already implemented
- Add subtle concrete/grit texture overlay CSS patterns on dark sections
- Remove the soft coral/teal orbs -- replace with sharper, more geometric accent elements
- Remove `.cinematic-vignette` soft vignette -- replace with harder edge gradients

---

## Motion Guidelines Update

From TFRC guide: "Motion should feel like tempo, not decoration. Keep animations short: 150-300ms for UI; 400-700ms for section reveals."

- Shorten all scroll animation durations from 700ms to 500ms
- Button hover transitions: 200ms (currently 300ms)
- Keep scroll-triggered reveals but make them snappier
- Keep the countdown flip animation
- Remove slow floating orb animations -- replace with subtle geometric pulse

---

## Implementation Steps

### Step 1: CSS Foundation Overhaul (`src/index.css`)

Complete replacement of all CSS custom properties:

```text
:root {
  --background: 220 15% 95%;           (Light mode: off-white)
  --foreground: 220 15% 10%;

  /* Base / Night: DEEP CHARCOAL */
  --primary: 220 15% 8%;
  --primary-foreground: 40 20% 92%;
  --primary-light: 220 12% 15%;
  --primary-dark: 220 18% 5%;

  /* Heat: MUTED GOLD / SAND YELLOW */
  --secondary: 42 70% 55%;
  --secondary-foreground: 220 15% 8%;
  --secondary-light: 42 75% 65%;
  --secondary-dark: 42 65% 45%;

  /* Voltage: NEON GREEN */
  --accent: 120 100% 50%;
  --accent-foreground: 220 15% 8%;

  --muted: 220 10% 90%;
  --muted-foreground: 220 10% 45%;
  --card: 40 15% 98%;
  --card-foreground: 220 15% 10%;
  --border: 220 10% 85%;
}
```

Update all gradient definitions, shadow colors, orb colors, and utility classes to use the new charcoal/gold/neon-green palette.

Replace `.surreal-orb` soft blurred orbs with sharper geometric accents. Update `.event-hero-bg` to use charcoal gradient. Update countdown timer colors (numbers in neon green, borders in gold). Update `.hero-energy-trail` to use neon green/gold instead of coral.

### Step 2: Tailwind Config Update (`tailwind.config.ts`)

- Remove the `energy` color that references undefined `--accent-energy` variables
- Ensure all color mappings align with new CSS variables

### Step 3: Hero Section (`HeroSection.tsx`)

Color changes only (layout stays as split-grid):
- Badge pill: Neon Green background with charcoal text
- "THE": Off-white
- "2004": **Muted Gold** (was coral)
- "M00VE" with "00" in **Neon Green** (stays green but brighter neon)
- Subtitle: Off-white/80
- CTA primary: **Neon Green** background (Voltage -- the "Go" signal)
- CTA secondary: Gold outline
- Stats: Gold icons, neon green for "FREE"
- Background: Deep charcoal gradient

### Step 4: Header (`Header.tsx`)

- Logo: "2004" in Gold, "00" in Neon Green
- Scrolled state: Charcoal background
- Nav links: Off-white, hover to Neon Green
- CTA button: Neon Green

### Step 5: CountdownTimer (`CountdownTimer.tsx`)

- Numbers: **Neon Green** (action color)
- Unit borders: Gold
- Label text: Off-white/70
- Separator: Gold with pulse

### Step 6: Problem Section (`ProblemSection.tsx`)

- Background: Light (off-white)
- Badge: Gold background with charcoal text
- Cards: White with **Gold** left border (was coral)
- Icons: Neon Green
- "Pattern" block: Deep charcoal background, gold accent text

### Step 7: Solution Section (`SolutionSection.tsx`)

- Background: Deep charcoal
- Badge: Neon Green pill
- Giant "2004": **Muted Gold** (premium feel)
- Cards: Charcoal glass with neon green icon backgrounds, gold border on hover
- Heading accents: Neon Green for action words

### Step 8: Benefits Section (`BenefitsSection.tsx`)

- Background: Off-white
- Perks checkmarks: Neon Green
- Requirements bullets: Gold
- Card headers: Charcoal with gold icon squares

### Step 9: HowItWorks Section (`HowItWorksSection.tsx`)

- Background: Deep charcoal
- Step number badges: Gold background
- Icons: Neon Green, hover to Gold
- Cards: Charcoal glass, neon green borders on hover

### Step 10: Event/Portfolio Section (`PortfolioSection.tsx`)

- Background: Deep charcoal
- Date badge: Gold
- Feature icons: Neon Green backgrounds
- CTA: Neon Green

### Step 11: Testimonials Section (`TestimonialsSection.tsx`)

- Background: Off-white
- Stats numbers: **Muted Gold**
- Quote icons: Neon Green
- Author avatars: Gold background

### Step 12: FAQ Section (`FAQSection.tsx`)

- Background: Light muted
- Remove references to undefined `hero-orb` classes
- Accordion items: Clean borders, gold hover accent
- Add scroll animations (currently missing)

### Step 13: Final CTA Section (`FinalCTASection.tsx`)

- Background: Deep charcoal
- "2004": Muted Gold
- CTA: Neon Green (the "Go" signal)
- Badge: Gold

### Step 14: Footer (`Footer.tsx`)

- Background: Deep charcoal
- Logo: Gold + Neon Green treatment
- Text: Off-white

### Step 15: Partners Bar (`PartnersBar.tsx`)

- Background: Deep charcoal
- "Powered By" text: Off-white/60
- Partner roles on hover: Neon Green (was secondary)

---

## Section Background Alternation Pattern

```text
HEADER     -> Transparent -> Deep Charcoal on scroll
HERO       -> Deep Charcoal (with visible athlete imagery)
PARTNERS   -> Deep Charcoal
PROBLEM    -> Off-White (light break)
SOLUTION   -> Deep Charcoal (dark)
HOW IT WORKS -> Deep Charcoal (dark)
BENEFITS   -> Off-White (light break)
EVENT      -> Deep Charcoal (dark)
TESTIMONIALS -> Off-White (light break)
FAQ        -> Light Muted
FINAL CTA  -> Deep Charcoal (dark)
FOOTER     -> Deep Charcoal
```

---

## Files Modified

| File | Changes |
|------|---------|
| `src/index.css` | Complete color system + gradient + utility overhaul |
| `tailwind.config.ts` | Remove undefined energy color |
| `src/components/sections/HeroSection.tsx` | Color classes update |
| `src/components/sections/ProblemSection.tsx` | Color classes update |
| `src/components/sections/SolutionSection.tsx` | Color classes update |
| `src/components/sections/BenefitsSection.tsx` | Color classes update |
| `src/components/sections/HowItWorksSection.tsx` | Color classes update |
| `src/components/sections/PortfolioSection.tsx` | Color classes update |
| `src/components/sections/TestimonialsSection.tsx` | Color classes update |
| `src/components/sections/FAQSection.tsx` | Fix broken classes + color update |
| `src/components/sections/FinalCTASection.tsx` | Color classes update |
| `src/components/Header.tsx` | Color classes update |
| `src/components/Footer.tsx` | Color classes update |
| `src/components/PartnersBar.tsx` | Color classes update |
| `src/components/CountdownTimer.tsx` | Color classes update |

---

## Expected Visual Outcome

- **Deep Charcoal dominance** -- Dark, gritty, urban nighttime feel
- **Muted Gold headlines** -- Premium, legacy, aspirational (bridging fitness + 2004 Estate)
- **Neon Green action elements** -- Electric CTAs, the "Go" signal, high energy
- **Off-White clarity** -- Clean readable body text on dark backgrounds
- **Snappier animations** -- Tempo-driven, 200-500ms, not decorative
- **Visible imagery** -- Athletes clearly seen, chiaroscuro lighting feel
- **High-Octane Urban Performance** -- Matching the brand essence from both documents

