

# Simplify Registration Form + Open Hub Input

## Overview
Streamline the registration form by removing unnecessary fields and replacing the predefined hub dropdown with a categorized, mostly free-text approach. No assumptions about which partners are fitness clubs.

## Changes

### 1. Remove Fields
Remove from the form, validation schema, and edge function:
- Tracking Device
- Emergency Contact Name and Phone
- T-shirt Size

These columns stay in the database (nullable) -- no migration needed for removal.

### 2. Restructure Hub Selection
Replace the current dropdown of predefined hubs with a two-step flow:

**Step 1 -- Select a Category (required):**
- Fitness Club / Gym
- University / Campus Community
- Others (Individual / Independent)

**Step 2 -- Type Your Hub Name (required, free text input):**
- For ALL categories, the user types in their own hub/community name
- No predefined dropdown lists -- the user tells us where they belong
- Placeholder text changes based on category:
  - Fitness Club / Gym: "e.g. Novare Fitness Club"
  - University / Campus: "e.g. University of Lagos"
  - Others: "e.g. My running group, or Individual"

### 3. Database Migration
Add a `hub_category` column:
```sql
ALTER TABLE public.challenge_registrations
  ADD COLUMN hub_category TEXT;
```

### 4. Update Edge Function
- Remove `tracking_device`, `emergency_contact_name`, `emergency_contact_phone`, `tshirt_size` from the validation and insert
- Add `hub_category` to the insert

### 5. Update "What You Get" Panel
Remove references to tracking/device perks if any. Keep it focused on challenge access, event pass, leaderboard, and community.

## Files Modified
| File | Change |
|------|--------|
| `src/pages/Register.tsx` | Remove 4 fields, replace hub dropdown with category select + free text input |
| `supabase/functions/register-challenge/index.ts` | Remove old fields, add `hub_category` |
| Database migration | Add `hub_category` column |

## Hub UX Flow
```text
[Select Hub Category]        --> [Type your hub/community name]
  - Fitness Club / Gym             "e.g. Novare Fitness Club"
  - University / Campus            "e.g. University of Lagos"
  - Others                         "e.g. My running group, or Individual"
```

