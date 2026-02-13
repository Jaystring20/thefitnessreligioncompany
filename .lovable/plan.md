

# Move Registration Inline into the Landing Page

## Overview
Instead of navigating to a separate `/register` page, the registration form will live directly on the landing page. Clicking any "Register Now" button will smoothly expand/reveal the form right there in the Final CTA section. This reduces navigation friction and keeps users on the page.

## How It Works

1. The Final CTA section already has a prominent "Register" button -- clicking it will toggle open a collapsible registration form directly below the CTA content
2. All "Register" links across the site (header nav, footer, hero CTA, other buttons) will become anchor links that scroll to the CTA section and auto-expand the form
3. The `/register` route will be removed from the router

## Changes

### 1. Create an Inline Registration Form Component
- Extract the form logic from `Register.tsx` into a new `InlineRegistrationForm.tsx` component
- Contains the full form (name, email, phone, gender, age group, hub category/name, terms checkbox, submit button)
- Keeps the same Zod validation and edge function submission
- Styled to fit inside the dark CTA section (uses `text-primary-foreground` instead of `text-foreground`)

### 2. Update FinalCTASection to Embed the Form
- Add a `useState` toggle (`showForm`) -- default `false`
- The "Register" button toggles `showForm` instead of linking to `/register`
- When `showForm` is `true`, the registration form slides open below the CTA using a smooth CSS transition (max-height animation)
- Add an `id="register"` anchor to the section so links can scroll to it
- The "What You Get" perks sidebar is not included inline (keeps it clean); just the form

### 3. Update All Register Links Site-Wide
- **Header.tsx**: Change `{ label: 'Register', href: '/register' }` to `{ label: 'Register', href: '/#register' }` and the "Register Now" button link
- **Footer.tsx**: Change the "Register Now" link from `/register` to `/#register`
- **HeroSection.tsx**: Change the "JOIN THE MOVEMENT" CTA `href` from `/register` to `/#register`
- **Index.tsx**: Wrap the `FinalCTASection` in `<section id="register">`

### 4. Remove the Register Route
- Remove the `/register` route from `App.tsx`
- The `Register.tsx` page file can remain but will no longer be routed to

### 5. Smooth Scroll + Auto-Expand Behavior
- When a user clicks any "Register" link, scroll smoothly to `#register` section
- Auto-expand the form on arrival using a URL hash check or a shared state approach
- On the landing page, use `useEffect` to detect `#register` in the URL and auto-open the form

## Technical Details

### Files to Modify

| File | Change |
|------|--------|
| `src/components/sections/FinalCTASection.tsx` | Embed inline form with expand/collapse toggle |
| `src/components/Header.tsx` | Change Register links from `/register` to `/#register` |
| `src/components/Footer.tsx` | Change Register link from `/register` to `/#register` |
| `src/components/sections/HeroSection.tsx` | Change CTA href from `/register` to `/#register` |
| `src/pages/Index.tsx` | Add `id="register"` wrapper around FinalCTASection |
| `src/App.tsx` | Remove `/register` route |

### New File

| File | Purpose |
|------|---------|
| `src/components/InlineRegistrationForm.tsx` | Extracted registration form component for inline use |

### Expand/Collapse Mechanism
- Uses CSS `max-height` transition with `overflow-hidden` for a smooth reveal
- Collapsed: `max-height: 0; opacity: 0`
- Expanded: `max-height: 1200px; opacity: 1` with a 500ms ease transition
- Form auto-scrolls into view after expanding

### Navigation Behavior
- From other pages (About, Sponsors, etc.), clicking "Register" navigates to `/#register` which loads the landing page and scrolls to the section
- `ScrollToTop` component should skip auto-scroll-to-top when `#register` hash is present so the anchor works correctly

