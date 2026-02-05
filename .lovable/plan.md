
# Icon Library Migration: Lucide to Phosphor + Hugeicons (Duotone)

## Overview
Replace all Lucide React icons with a combination of **Phosphor Icons** (for UI components) and **Hugeicons** (for main sections), using the **Duotone** style to create a more sophisticated, premium visual identity that matches the bold 2004 M00VE brand.

---

## Why This Combination?

| Library | Best For | Benefit |
|---------|----------|---------|
| **Phosphor Icons** | UI components, navigation, system icons | 6 weights with consistent aesthetic, excellent duotone support |
| **Hugeicons** | Section icons, feature cards, hero elements | 40,000+ icons with premium duotone/multi-color options |

The Duotone style adds depth and visual interest, perfect for the athletic, bold 2004 brand identity.

---

## Installation

```text
npm install @phosphor-icons/react @hugeicons/react @hugeicons/core-free-icons
```

---

## Icon Mapping Strategy

### Main Section Icons (Hugeicons Duotone)

| Component | Current Lucide | New Hugeicons |
|-----------|---------------|---------------|
| **HeroSection** | Zap, Footprints, Timer, Dumbbell, ArrowRight | FlashIcon, FootprintsIcon, TimerIcon, DumbbellIcon, ArrowRightIcon |
| **ProblemSection** | XCircle, AlertTriangle | CancelCircleIcon, AlertTriangleIcon |
| **SolutionSection** | Zap, Target, Users, Flame | FlashIcon, Target01Icon, UserGroup01Icon, FireIcon |
| **HowItWorksSection** | CheckCircle, Camera, Users, Send, ArrowRight | CheckmarkCircle01Icon, Camera01Icon, UserGroup01Icon, SentIcon, ArrowRightIcon |
| **BenefitsSection** | Award, Gift, Star, Trophy, Flame, Users | AwardIcon, Gift01Icon, StarIcon, Trophy01Icon, FireIcon, UserGroup01Icon |
| **PortfolioSection (Event)** | Calendar, MapPin, Trophy, Music, Dumbbell, Medal | Calendar01Icon, Location01Icon, Trophy01Icon, MusicNote01Icon, DumbbellIcon, Medal01Icon |
| **TestimonialsSection** | Quote, Star | QuoteDownIcon, StarIcon |
| **FinalCTASection** | ArrowRight | ArrowRightIcon |

### UI Component Icons (Phosphor Duotone)

| Component | Current Lucide | New Phosphor |
|-----------|---------------|--------------|
| **Header** | Moon, Sun, Menu, X | Moon, Sun, List, X |
| **Accordion** | ChevronDown | CaretDown |
| **Dialog/Sheet** | X | X |
| **Select** | Check, ChevronDown, ChevronUp | Check, CaretDown, CaretUp |
| **Carousel** | ArrowLeft, ArrowRight | ArrowLeft, ArrowRight |
| **Navigation** | ChevronDown, ChevronRight | CaretDown, CaretRight |
| **Pagination** | ChevronLeft, ChevronRight, MoreHorizontal | CaretLeft, CaretRight, DotsThree |

---

## Implementation Steps

### Step 1: Install Dependencies
Add both icon packages to the project.

### Step 2: Create Icon Wrapper Components
Create reusable wrapper components for consistent styling:

```text
src/components/icons/
  ├── HugeIcon.tsx       # Wrapper for Hugeicons with duotone defaults
  └── PhosphorIcon.tsx   # Wrapper for Phosphor with duotone defaults
```

### Step 3: Update Main Section Components
Transform each section file to use Hugeicons:
- HeroSection.tsx
- ProblemSection.tsx
- SolutionSection.tsx
- HowItWorksSection.tsx
- BenefitsSection.tsx
- PortfolioSection.tsx (EventSection)
- TestimonialsSection.tsx
- FinalCTASection.tsx

### Step 4: Update Header Component
Replace Lucide icons with Phosphor duotone for navigation icons.

### Step 5: Update UI Components
Migrate the following UI components to Phosphor:
- accordion.tsx
- dialog.tsx
- sheet.tsx
- select.tsx
- dropdown-menu.tsx
- context-menu.tsx
- menubar.tsx
- navigation-menu.tsx
- pagination.tsx
- carousel.tsx
- breadcrumb.tsx
- checkbox.tsx
- radio-group.tsx
- command.tsx
- input-otp.tsx
- resizable.tsx
- sidebar.tsx
- toast.tsx
- calendar.tsx

### Step 6: Configure Duotone Colors
Set up consistent duotone color scheme matching the 2004 brand:
- Primary color: Deep Navy (#1a2744)
- Secondary color: Lime Green (for duotone accent)
- The duotone style will use these colors for the two-tone effect

### Step 7: Remove Lucide Dependency
After all migrations are complete, remove lucide-react from package.json.

---

## Duotone Styling Configuration

### Hugeicons Duotone Usage
```text
<HugeiconsIcon 
  icon={DumbbellIcon} 
  size={32} 
  color="currentColor"
  strokeWidth={1.5}
/>
```

### Phosphor Duotone Usage
```text
<Trophy 
  size={32} 
  weight="duotone" 
  color="hsl(var(--secondary))"
/>
```

---

## Files to Modify

### New Files
1. `src/components/icons/HugeIcon.tsx` - Wrapper component
2. `src/components/icons/PhosphorIcon.tsx` - Wrapper component

### Section Components (8 files)
1. `src/components/sections/HeroSection.tsx`
2. `src/components/sections/ProblemSection.tsx`
3. `src/components/sections/SolutionSection.tsx`
4. `src/components/sections/HowItWorksSection.tsx`
5. `src/components/sections/BenefitsSection.tsx`
6. `src/components/sections/PortfolioSection.tsx`
7. `src/components/sections/TestimonialsSection.tsx`
8. `src/components/sections/FinalCTASection.tsx`

### Other Components (4 files)
1. `src/components/Header.tsx`
2. `src/components/BeforeAfterTransformation.tsx`
3. `src/components/TechEnabledDemo.tsx`
4. `src/components/sections/CommunitySection.tsx`

### UI Components (19 files)
All files in `src/components/ui/` that import from lucide-react

### Configuration (1 file)
1. `package.json` - Add new deps, remove lucide-react

---

## Visual Impact

The Duotone style will create:
- **Depth**: Two-color rendering adds dimensionality
- **Premium feel**: More sophisticated than flat outline icons
- **Brand cohesion**: Secondary lime green as accent color in icons
- **Athletic energy**: Bold, dynamic appearance matching the 2004 M00VE identity
