

# Community Hub Ecosystem & Ambassador Framework

## The Big Picture

This plan connects the **registration flow**, **community hub system**, and **ambassador leadership** into one cohesive ecosystem that drives participation in the 2004 Steps Challenge.

```text
Registration --> Auto-matched to Hub --> Hub has Ambassador --> Ambassador drives participation
     |                                        |
     v                                        v
  Leaderboard                          Hub Events & Growth
```

---

## Current State (What Exists Today)

- Registration form collects `hub_category` + `hub_location` as free text, stored in `challenge_registrations`
- Community Hubs exist as a separate system (`community_hubs` table) with join/leave via user accounts
- No connection between a challenge registration and a community hub membership
- No ambassador role or hub management capabilities
- Hub creation requires auth but has no approval workflow

---

## Phase 1: Connect Registration to Community Hubs

### Registration Form Update

Replace the free-text "Hub / Community Name" field with a **searchable dropdown** of existing hubs (filtered by the selected category), plus a "My hub isn't listed" option that falls back to free text.

**Why**: This auto-matches registrants to real hubs, giving you clean data instead of variations like "Novare", "Novare Fitness", "novare fitness club" all being separate entries.

**Files changed**:
- `src/components/InlineRegistrationForm.tsx` -- add hub search/select
- `src/pages/Register.tsx` -- same update for the standalone form

### Backend: Link Registration to Hub ID

**Database migration**:
- Add `hub_id` column (nullable UUID, foreign key to `community_hubs`) to `challenge_registrations`
- When a registrant selects an existing hub, store the `hub_id`
- When they type a new name, store only `hub_location` text (for admin review later)

**Edge function update** (`register-challenge/index.ts`):
- Accept optional `hub_id` field
- Validate it exists in `community_hubs` if provided

---

## Phase 2: Ambassador Role & Application

### New Database Tables

**`ambassador_applications`** table:
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Primary key |
| user_id | uuid | The applicant (references auth.users) |
| hub_id | uuid | Which hub they want to lead (references community_hubs) |
| motivation | text | Why they want to be an ambassador |
| status | enum | `pending`, `approved`, `rejected` |
| reviewed_by | uuid | Admin who reviewed |
| created_at | timestamp | |
| reviewed_at | timestamp | |

**Add `ambassador_id`** column to `community_hubs` table:
- Nullable UUID referencing auth.users
- When an application is approved, this gets set

**New enum**: `ambassador_status` with values `pending`, `approved`, `rejected`

### RLS Policies
- Authenticated users can INSERT their own applications
- Users can SELECT their own applications
- Admins can SELECT/UPDATE all applications

### Ambassador Application Flow

1. User visits a Community Hub detail page (`/community/:slug`)
2. If no ambassador is assigned, show "Apply to Lead This Hub" button
3. Clicking opens a modal with a short form (motivation text)
4. Submission creates a row in `ambassador_applications` with status `pending`
5. Admin reviews in the admin dashboard and approves/rejects
6. On approval: set `community_hubs.ambassador_id` to the user, optionally send notification email

**Files changed/created**:
- `src/pages/CommunityHubDetail.tsx` -- add "Apply to Lead" button + modal
- `src/components/community/AmbassadorApplyModal.tsx` -- new component
- `src/pages/admin/AdminAmbassadors.tsx` -- new admin page for reviewing applications

---

## Phase 3: Ambassador Hub Management

Once approved, an ambassador gets management powers on their hub page.

### Hub Management Features

When `hub.ambassador_id === user.id`, the hub detail page shows:

1. **Edit Hub Info** -- Update description, location, logo (using file upload to storage)
2. **Invite Link** -- A shareable URL like `/community/novare-fitness?ref=ambassador` that pre-fills hub selection during registration
3. **Hub Events** -- Create local meetups/training sessions visible on the hub page

### New Database Table: `hub_events`

| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Primary key |
| hub_id | uuid | References community_hubs |
| created_by | uuid | The ambassador |
| title | text | Event name |
| description | text | Details |
| event_date | timestamp | When it happens |
| location | text | Where |
| created_at | timestamp | |

**RLS**: Ambassadors can INSERT/UPDATE/DELETE events for hubs where they are the ambassador. Anyone can SELECT.

**Files changed/created**:
- `src/pages/CommunityHubDetail.tsx` -- add management panel for ambassadors
- `src/components/community/HubManagePanel.tsx` -- edit hub info
- `src/components/community/HubEventForm.tsx` -- create/edit events
- `src/components/community/HubEventCard.tsx` -- display events

---

## Phase 4: Admin Dashboard Additions

### Ambassador Management Page (`/admin/ambassadors`)

- Table of all applications with status filter (pending/approved/rejected)
- Approve/reject buttons with confirmation
- View ambassador's hub and member count

### Unmatched Registrations View

- In `AdminRegistrations`, highlight registrations where `hub_id` is null (typed a custom hub name)
- Admin can manually create a hub from that text and link the registration

**Files changed/created**:
- `src/pages/admin/AdminAmbassadors.tsx` -- new page
- `src/pages/admin/AdminRegistrations.tsx` -- add unmatched hub column
- `src/App.tsx` -- add `/admin/ambassadors` route

---

## Phase 5: Hub Events on Events Page

Surface community hub events alongside the F.R.E.E. quarterly series on the Events Hub.

- Query `hub_events` for upcoming events
- Display in a "Community Events" section below the main F.R.E.E. editions
- Each card shows hub name, event title, date, location

**Files changed**:
- `src/pages/Events.tsx` -- add community events section

---

## Data Flow Summary

```text
USER REGISTERS
  |
  +--> Selects existing hub? --> hub_id saved in challenge_registrations
  |       |
  |       +--> User prompted to create account & join hub
  |
  +--> Types new hub name? --> hub_location text saved (no hub_id)
          |
          +--> Admin reviews, creates hub, links registration

AMBASSADOR APPLIES
  |
  +--> ambassador_applications (status: pending)
  |
  +--> Admin approves --> community_hubs.ambassador_id set
  |
  +--> Ambassador manages hub page, creates events, shares invite links
```

---

## Implementation Order

1. **Database first** -- Create `ambassador_applications` table, `hub_events` table, add `ambassador_id` to `community_hubs`, add `hub_id` to `challenge_registrations`
2. **Registration form** -- Add hub search/select dropdown
3. **Edge function** -- Accept `hub_id` in `register-challenge`
4. **Ambassador application** -- Apply modal + admin review page
5. **Hub management** -- Ambassador panel on hub detail page
6. **Hub events** -- Create/display events
7. **Events page** -- Surface community events

---

## Technical Notes

- Ambassador status is NOT stored in `user_roles` (that's for site-wide admin). Instead it's determined by `community_hubs.ambassador_id = user.id`
- Hub search uses a Supabase query with `ilike` filter for fuzzy matching
- File uploads for hub logos will require creating a Supabase storage bucket
- All new tables get RLS policies; ambassador management actions are validated by checking `ambassador_id` match
- The `ambassador_applications` enum follows the existing pattern of using Postgres enums (like `app_role`, `hub_category`)

