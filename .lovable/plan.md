

## Problem

All admin pages use `text-primary-foreground` for headings and table text. In light mode, `--primary-foreground` is `hsl(40 20% 92%)` — a near-white color designed for text **on dark primary backgrounds**. But admin pages use `bg-background` (light gray), so the text becomes invisible/washed out.

## Fix

Replace `text-primary-foreground` with `text-foreground` across all 5 admin pages. The `--foreground` token is dark in light mode and light in dark mode, which is the correct semantic for text on `bg-background`.

### Files to update

**1. `src/pages/admin/AdminDashboard.tsx`**
- Line 61: `text-primary-foreground` → `text-foreground` (Users icon color)
- Line 68: h1 heading → `text-foreground`
- Line 80: card count → `text-foreground`

**2. `src/pages/admin/AdminRegistrations.tsx`**
- Line 43: h1 heading → `text-foreground`
- Line 67: name cell → `text-foreground`

**3. `src/pages/admin/AdminContacts.tsx`**
- Line 42: h1 heading → `text-foreground`
- Line 61: name cell → `text-foreground`

**4. `src/pages/admin/AdminHubs.tsx`**
- Line 56: h1 heading → `text-foreground`
- Line 75: hub name cell → `text-foreground`
- Line 78: member count cell → `text-foreground`

**5. `src/pages/admin/AdminUsers.tsx`**
- Line 41: h1 heading → `text-foreground`
- Line 57: display name cell → `text-foreground`

This is a straightforward find-and-replace of `text-primary-foreground` → `text-foreground` in all admin page files. No logic changes needed.

