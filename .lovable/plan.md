

# Community Hub - Standalone Build

## Overview

A new Community Hub section of the site where users can browse community categories (Gym Clubs, Campuses, Organizations, Individuals/Families), view individual hub pages with member stats, and join a community by creating an account. Pre-seeded with known Nigerian fitness clubs and universities.

## Page Structure

### 1. Community Hub Directory (`/community`)
- Hero banner with Fitness Religion branding
- 4 category cards: Gym Clubs, Campuses, Organizations, Individuals/Families
- Each category expands to show its hubs with member counts
- Search/filter functionality across all hubs
- "Create Your Hub" CTA for unlisted communities

### 2. Individual Hub Pages (`/community/:slug`)
- Hub banner with name, category, location, member count
- Members list (public profiles: name, avatar, join date)
- Community stats: total members, total steps, active participants
- "Join This Hub" button (triggers auth flow if not logged in)

### 3. Auth Pages (`/auth`)
- Sign up with email/password
- Login page
- Profile setup after signup (display name, avatar, bio)

## Database Schema

### New Tables

**profiles**
- `id` (uuid, FK to auth.users, PK)
- `display_name` (text)
- `avatar_url` (text, nullable)
- `bio` (text, nullable)
- `created_at` (timestamptz)

**community_hubs**
- `id` (uuid, PK)
- `name` (text, unique)
- `slug` (text, unique) -- URL-friendly name
- `category` (enum: gym_club, campus, organization, individual_family)
- `description` (text, nullable)
- `location` (text, nullable)
- `logo_url` (text, nullable)
- `is_verified` (boolean, default false) -- pre-seeded hubs are verified
- `created_by` (uuid, FK to auth.users, nullable)
- `created_at` (timestamptz)

**community_memberships**
- `id` (uuid, PK)
- `user_id` (uuid, FK to auth.users)
- `hub_id` (uuid, FK to community_hubs)
- `joined_at` (timestamptz)
- `unique(user_id, hub_id)`

### RLS Policies
- **profiles**: Users can read all profiles, update only their own. Auto-created via trigger on signup.
- **community_hubs**: Anyone can read. Authenticated users can insert (create new hub). Only creator can update.
- **community_memberships**: Anyone can read (for member counts). Authenticated users can insert/delete their own memberships.

### Seed Data
Pre-populate `community_hubs` with:
- **Gym Clubs**: Novare Fitness Club, i-Fitness, Fitness Religion HQ, and others
- **Campuses**: University of Lagos (UNILAG), Lagos State University (LASU), University of Ibadan, Covenant University, Babcock University, and others
- **Organizations**: (empty -- let companies register themselves)
- **Individual/Family**: One default "Independent Movers" hub

## New Files

| File | Purpose |
|---|---|
| `src/pages/Auth.tsx` | Login/Signup page |
| `src/pages/CommunityHub.tsx` | Hub directory with category browsing |
| `src/pages/CommunityHubDetail.tsx` | Individual hub page with members and stats |
| `src/hooks/useAuth.ts` | Auth state hook (session, user, sign in/out) |
| `src/components/AuthForm.tsx` | Reusable login/signup form component |
| `src/components/community/HubCard.tsx` | Hub preview card for directory |
| `src/components/community/MemberCard.tsx` | Member profile card |
| `src/components/community/CategoryFilter.tsx` | Category tab/filter bar |

## Modified Files

| File | Change |
|---|---|
| `src/App.tsx` | Add routes: `/community`, `/community/:slug`, `/auth` |
| `src/components/Header.tsx` | Add "Community" to navigation menu; add `/community` to Fitness Religion pages |
| `src/components/Footer.tsx` | Add `/community` to Fitness Religion pages |

## Implementation Sequence

1. Database migration: Create enum, tables, trigger, RLS policies, and seed data
2. Auth system: Auth page, useAuth hook, protected actions
3. Community Hub directory page with category browsing
4. Individual hub detail pages with member lists
5. Join/leave hub functionality
6. Profile setup flow after signup
7. Navigation and branding updates

## Branding
- `/community` and `/community/:slug` will use Fitness Religion branding (logo, copyright)
- Color scheme follows the existing Fitness Religion page patterns (dark primary, gold secondary, orange accent)

