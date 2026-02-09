

# Hero Section: Apple-Inspired Animated Experience

## Philosophy
Applying Dieter Rams' principles -- **less but better**. Strip away visual noise, let whitespace and motion tell the story. Apple's approach: large typography that animates with purpose, smooth parallax depth, and reveal-on-scroll choreography that makes the user feel like they're "discovering" the content.

---

## Core Animations & Effects

### 1. Parallax Depth Layers
The hero will have 3 depth layers that move at different scroll speeds, creating a cinematic parallax:
- **Background layer** (slowest): Subtle gradient shift + geometric grid lines
- **Middle layer**: The athlete image, moving slightly slower than scroll
- **Foreground layer** (fastest): Text content, moving at normal scroll speed

This uses the existing `scrollY` state with `transform: translateY(scrollY * multiplier)`.

### 2. Text Reveal Animation (Apple-style)
Instead of simple fade-ins, each headline word will use a **clip-path reveal** -- text slides up from behind a mask, like it's being "uncovered." This is the signature Apple keynote animation.

- "THE" clips in from below
- "2004" scales from 0.8 to 1.0 while fading in
- "M00VE" clips in from below with a slight delay
- Subtitle text fades in word-by-word (or line-by-line)

### 3. Smooth Gradient Background Shift
The hero background will have a subtle animated gradient that slowly shifts position over time (8-10s loop), giving the dark charcoal a living, breathing quality -- like ambient light moving across a dark room.

### 4. Floating Geometric Accents
Instead of blurred orbs, add 2-3 thin geometric lines/shapes (gold outlines) that float subtly with parallax. These are minimal, architectural -- Rams-inspired "honest" decoration.

### 5. Image Reveal with Soft Scale
The athlete image enters with a combined animation:
- Starts slightly scaled up (1.05) and blurred (2px)
- Transitions to scale(1) and blur(0) over 800ms
- Creates a "focus pull" cinema effect

### 6. Scroll-Triggered Progression
As the user scrolls past the hero:
- Text elements fade out upward (parallax exit)
- Image subtly scales down and fades
- A soft gradient wipe transitions into the next section

---

## Technical Implementation

### New CSS Keyframes (`src/index.css`)
- `clipRevealUp`: Uses `clip-path: inset(100% 0 0 0)` to `inset(0)` for the text mask reveal
- `focusPull`: Scale 1.05 + blur 2px to scale 1 + blur 0 for the image
- `ambientGradient`: Slow background-position shift for living gradient
- `geometricFloat`: Subtle translate + rotate for accent shapes

### Hero Section Changes (`HeroSection.tsx`)
- Add parallax transforms using the existing `scrollY` state on background, image, and text layers
- Replace `animate-slide-left` / `animate-scale-in` with new `animate-clip-reveal` class
- Add 2 thin geometric accent `<div>` elements (gold borders, rotated, absolute positioned) with float animation
- Add `animate-focus-pull` to the athlete image
- Add scroll-based opacity fadeout: `style={{ opacity: Math.max(0, 1 - scrollY / 600) }}`
- Add the animated gradient background as a pseudo-element or dedicated div

### Animation Sequence (Refined)

| Delay | Element | Effect |
|-------|---------|--------|
| 0.0s | Background gradient | Ambient shift begins |
| 0.1s | Geometric accent 1 | Fades in, begins floating |
| 0.3s | Badge pill | Clips in from below |
| 0.5s | "THE" | Clip-reveal upward |
| 0.7s | "2004" | Scale-in with slight blur clear |
| 0.9s | "M00VE" | Clip-reveal upward |
| 1.1s | Subtitle | Fade in, translate up 10px |
| 1.3s | Countdown | Fade up |
| 0.4s | Athlete image | Focus-pull (scale + blur clear) |
| 1.5s | CTAs | Fade up |
| 1.7s | Stats bar | Fade in |
| 0.2s | Geometric accent 2 | Fades in, begins floating |

---

## Files Modified

| File | Changes |
|------|--------|
| `src/index.css` | Add `clipRevealUp`, `focusPull`, `ambientGradient`, `geometricFloat` keyframes + utility classes |
| `src/components/sections/HeroSection.tsx` | Add parallax scroll transforms, clip-reveal animations, geometric accents, focus-pull image, scroll-based fade-out |

---

## Design Principles Applied (Dieter Rams)

1. **Innovative** -- Clip-path reveals and focus-pull are uncommon, modern techniques
2. **Useful** -- Animations guide eye flow (badge to headline to CTA)
3. **Aesthetic** -- Minimal, purposeful motion
4. **Understandable** -- Clear hierarchy through staggered reveals
5. **Unobtrusive** -- No flashy particle effects; subtle geometric accents
6. **Honest** -- Motion serves the content, doesn't distract from it
7. **Long-lasting** -- Timeless Apple-like approach, not trendy
8. **Thorough** -- Every detail (parallax speed, blur amount) is considered
9. **Environmentally friendly** -- Lightweight CSS animations, no heavy JS libraries
10. **As little design as possible** -- Remove noise, let typography and image breathe

