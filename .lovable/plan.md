

# Color System Inversion + Heavy Animation Integration

## Overview
This plan restructures the entire color system following **The Discovery Lagos** approach where the Teal/Navy is the dominant primary color with strategic lime green accents. The images will be fully visible without heavy overlays, and the page will feature extensive scroll-triggered and micro-animations.

---

## Color Hierarchy Restructuring

| Role | Current | New |
|------|---------|-----|
| **Primary** | Lime Green (dominant background) | Deep Teal/Navy (dominant background) |
| **Secondary** | Teal/Navy | Coral/Orange (energy, CTAs) |
| **Accent** | Coral (energy pops) | Lime Green (highlights, accents only) |

### New CSS Variable Mapping:

```text
--primary: 200 55% 18%        (Deep Teal/Navy - Hero color)
--primary-foreground: 0 0% 100%  (White text on teal)
--primary-light: 200 50% 25%
--primary-dark: 200 60% 12%

--secondary: 12 100% 55%      (Coral/Orange - Energy CTAs)
--secondary-foreground: 0 0% 100%
--secondary-light: 12 100% 65%
--secondary-dark: 12 100% 45%

--accent: 82 85% 50%          (Lime Green - Accents ONLY)
--accent-foreground: 200 55% 12%
```

---

## Image Visibility Enhancement

### Current Issue:
Images have `opacity-40` and heavy gradient overlays hiding them.

### Solution:
- Hero images: `opacity-70` to `opacity-80` (visible but atmospheric)
- Overlay gradients: Much lighter, positioned at edges only
- Add parallax scrolling effects for depth

---

## Heavy Animation Integration

### 1. Scroll-Triggered Animations (Intersection Observer)
Create a reusable hook and apply to all sections:

- **Fade Up on Scroll**: Elements fade in + slide up when entering viewport
- **Stagger Children**: Cards animate in sequence with 100ms delays
- **Scale In**: Hero elements scale from 0.9 to 1
- **Reveal from Side**: Text blocks slide in from left/right

### 2. Continuous Background Animations
- **Floating Orbs**: Smooth 8-12s infinite float cycles
- **Parallax Layers**: Background elements move at different speeds on scroll
- **Gradient Shifts**: Subtle color shifts in backgrounds

### 3. Interactive Micro-Animations
- **Button Hover**: Scale + shadow + color transition
- **Card Hover**: Lift + border glow + tilt
- **Number Flip**: Countdown numbers animate on change
- **Text Reveal**: Letters animate in sequence

### 4. Page Transition Animations
- **Section Enter**: Each section has entrance animation
- **Hero Sequence**: Staggered reveal of hero elements

---

## Implementation Steps

### Step 1: Create Animation Hook
**New file: `src/hooks/useScrollAnimation.tsx`**

Custom hook using Intersection Observer to trigger animations when elements enter viewport.

```text
Features:
- Configurable threshold (0-1)
- Optional delay before animation
- Multiple animation type support
- Reusable across all components
```

### Step 2: Update CSS Color Variables
**File: `src/index.css`**

Replace the color system completely:

```text
:root {
  /* Primary: DEEP TEAL/NAVY (The Hero Color) */
  --primary: 200 55% 18%;
  --primary-foreground: 0 0% 100%;
  --primary-light: 200 50% 25%;
  --primary-dark: 200 60% 12%;

  /* Secondary: CORAL/ORANGE (Energy CTAs) */
  --secondary: 12 100% 55%;
  --secondary-foreground: 0 0% 100%;

  /* Accent: LIME GREEN (Highlights Only) */
  --accent: 82 85% 50%;
  --accent-foreground: 200 55% 12%;
}
```

### Step 3: Add New Animation Keyframes
**File: `src/index.css`**

Add comprehensive animation library:

```text
New Animations:
- @keyframes slideInFromLeft
- @keyframes slideInFromRight
- @keyframes scaleReveal
- @keyframes textReveal
- @keyframes floatParallax
- @keyframes shimmerGlow
- @keyframes bounceIn
- @keyframes flipIn (for countdown numbers)
- @keyframes pulseScale
- @keyframes gradientShift
```

### Step 4: Update Hero Section
**File: `src/components/sections/HeroSection.tsx`**

Changes:
- Remove image `opacity-40`, change to `opacity-75`
- Reduce overlay gradient intensity
- Background: Teal/Navy dominant
- Lime green only on accent elements (badge, specific highlights)
- Coral/Orange on CTA buttons
- Add staggered animation delays
- Add parallax effect on scroll
- Massive headline with letter-by-letter reveal option

### Step 5: Update CountdownTimer
**File: `src/components/CountdownTimer.tsx`**

Changes:
- Style with teal/navy background
- Numbers in coral/orange (energy color)
- Lime green subtle accents
- Add flip animation when numbers change

### Step 6: Update Problem Section
**File: `src/components/sections/ProblemSection.tsx`**

Changes:
- Background: Teal/Navy (not lime)
- Cards: White/light background with coral borders
- Lime green checkmarks/icons as accents
- Scroll-triggered card animations

### Step 7: Update Solution Section
**File: `src/components/sections/SolutionSection.tsx`**

Changes:
- The giant "2004" in Coral/Orange (not lime green)
- Background: Lighter teal section
- Cards with lime green icon accents
- Scroll-triggered reveal animations

### Step 8: Update Benefits Section
**File: `src/components/sections/BenefitsSection.tsx`**

Changes:
- Background: Deep Teal/Navy
- Cards: White or light teal
- Coral/Orange for requirements bullets
- Lime green for perks checkmarks
- Staggered card entrance animations

### Step 9: Update All Remaining Sections
Apply color system changes to:
- `src/components/sections/HowItWorksSection.tsx`
- `src/components/sections/PortfolioSection.tsx`
- `src/components/sections/TestimonialsSection.tsx`
- `src/components/sections/FinalCTASection.tsx`
- `src/components/Footer.tsx`
- `src/components/Header.tsx`

### Step 10: Create Parallax Background Component
**New file: `src/components/ParallaxBackground.tsx`**

Reusable component for parallax effects on section backgrounds.

---

## Visual Section Flow

```text
+==================================================+
|  HEADER - Teal/Navy transparent -> solid on scroll |
|  Logo: White + Lime accents | CTA: Coral button   |
+==================================================+
|                                                   |
|  HERO - Teal/Navy base                            |
|  [VISIBLE ATHLETE IMAGES - 75% opacity]           |
|  Headline: White text, "2004" in CORAL            |
|  Badge: Lime green pill                           |
|  CTA: CORAL button with hover animation           |
|  Stats: White + Lime accents                      |
|                                                   |
+==================================================+
|                                                   |
|  PROBLEM - Light gray/white section               |
|  Cards: Coral left border, scroll-animate in      |
|                                                   |
+==================================================+
|                                                   |
|  SOLUTION - Teal/Navy section                     |
|  Giant "2004": CORAL color (not lime)             |
|  Cards: Glass with lime icon accents              |
|                                                   |
+==================================================+
|                                                   |
|  BENEFITS - Deep Teal/Navy                        |
|  Perks: Lime checkmarks                           |
|  Requirements: Coral bullets                      |
|                                                   |
+==================================================+
|                                                   |
|  HOW IT WORKS - Alternating colors                |
|  Timeline with scroll-triggered reveals           |
|                                                   |
+==================================================+
|                                                   |
|  EVENT - Full Teal with CORAL CTAs                |
|  Cards animate on scroll                          |
|                                                   |
+==================================================+
|                                                   |
|  TESTIMONIALS - Light section                     |
|  Quote marks in Lime, cards animate               |
|                                                   |
+==================================================+
|                                                   |
|  FINAL CTA - Teal gradient                        |
|  "2004" in CORAL, CTA in Coral                    |
|  Urgency pulse animation                          |
|                                                   |
+==================================================+
|                                                   |
|  FOOTER - Deep Teal/Navy                          |
|  Links: White, Lime accents on hover              |
|                                                   |
+==================================================+
```

---

## Animation Classes Summary

| Class | Effect | Usage |
|-------|--------|-------|
| `.animate-on-scroll` | Fade up when visible | Any scrollable element |
| `.animate-stagger-child` | Delayed child animation | Grid items |
| `.animate-scale-reveal` | Scale 0.9 to 1 | Hero elements |
| `.animate-slide-left` | Slide from left | Text blocks |
| `.animate-slide-right` | Slide from right | Images |
| `.animate-float` | Continuous float | Background orbs |
| `.animate-parallax` | Scroll parallax | Background layers |
| `.animate-flip` | Number flip | Countdown digits |
| `.animate-pulse-cta` | Subtle pulse | CTA buttons |
| `.hover-lift` | Lift + shadow on hover | Cards |
| `.hover-glow` | Border glow on hover | Interactive elements |

---

## Files to Modify

| File | Changes |
|------|---------|
| `src/index.css` | Complete color system overhaul + new animations |
| `src/hooks/useScrollAnimation.tsx` | NEW - Intersection Observer hook |
| `src/components/ParallaxBackground.tsx` | NEW - Parallax component |
| `src/components/sections/HeroSection.tsx` | Color + image visibility + animations |
| `src/components/sections/ProblemSection.tsx` | Color + scroll animations |
| `src/components/sections/SolutionSection.tsx` | "2004" to Coral + animations |
| `src/components/sections/BenefitsSection.tsx` | Color system + animations |
| `src/components/sections/HowItWorksSection.tsx` | Color + timeline animations |
| `src/components/sections/PortfolioSection.tsx` | Color + card animations |
| `src/components/sections/TestimonialsSection.tsx` | Color + quote animations |
| `src/components/sections/FinalCTASection.tsx` | Color + urgency animations |
| `src/components/CountdownTimer.tsx` | Number flip animation + colors |
| `src/components/Header.tsx` | Color adjustments |
| `src/components/Footer.tsx` | Color adjustments |

---

## Expected Visual Outcome

- **Teal/Navy dominance** - Premium, cinematic, dark athletic feel
- **Coral/Orange energy** - All CTAs and action elements pop
- **Lime green strategic accents** - Badges, checkmarks, hover states
- **Visible imagery** - Athletes clearly seen, not hidden by overlays
- **Heavy animations** - Every element has purposeful motion
- **Scroll-driven experience** - Page comes alive as you scroll
- **Professional and intense** - Matching The Discovery Lagos quality

