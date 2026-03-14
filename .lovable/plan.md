

## Plan: Editable Admin Registrations + Onboarding Email via Resend + Tracking Status

### What we're solving

1. **Admin can't edit registrations** — currently read-only table
2. **Confirmation email is bare-bones** — no onboarding instructions (download app, join challenge code, etc.)
3. **No way to track who actually onboarded** — once registered, there's no status tracking

---

### Changes

#### 1. Add `onboarding_status` column to `challenge_registrations`

New database migration adding:
- `onboarding_status TEXT DEFAULT 'registered'` — tracks where each person is in the funnel (values: `registered`, `app_downloaded`, `challenge_joined`, `active`)
- `admin_notes TEXT` — free-text field for admin to annotate registrations
- Also add an UPDATE RLS policy so admins can edit registrations

#### 2. Upgrade Admin Registrations page with inline editing

Rebuild `AdminRegistrations.tsx` to support:
- **Click-to-edit** on key fields: `onboarding_status` (dropdown), `hub_location`, `tshirt_size`, `admin_notes`
- **Status badge** with color coding per onboarding status
- **Save** via Supabase update on blur/confirm
- **Search/filter** bar to find registrations by name or email
- **Resend onboarding email** button per row — calls a new edge function

#### 3. Create `send-onboarding-email` edge function

A new edge function that accepts a registration ID, fetches the record, and sends a detailed onboarding email via Resend containing:
- Welcome message with participant name
- Step 1: Download Stridekick (iOS + Android links)
- Step 2: Create account and connect device
- Step 3: Join challenge with code `J5WOPZ` and direct link
- Challenge dates and hashtag
- Branded HTML template matching the app's dark theme

#### 4. Upgrade the auto-send email in `register-challenge`

Replace the current bare confirmation email with the full onboarding email content (same template as above), so every new registrant gets complete setup instructions immediately.

#### 5. Update Supabase types

After migration, the types file will auto-update to include `onboarding_status` and `admin_notes`.

---

### Files to create/modify

| File | Action |
|------|--------|
| `supabase/migrations/` | New migration: add columns + admin UPDATE policy |
| `supabase/functions/send-onboarding-email/index.ts` | New edge function for manual resend |
| `supabase/functions/register-challenge/index.ts` | Upgrade email template with full onboarding content |
| `supabase/config.toml` | Add `send-onboarding-email` function config |
| `src/pages/admin/AdminRegistrations.tsx` | Add inline editing, status badges, search, resend button |

---

### Technical details

**Migration SQL:**
```sql
ALTER TABLE public.challenge_registrations
  ADD COLUMN onboarding_status text NOT NULL DEFAULT 'registered',
  ADD COLUMN admin_notes text;

CREATE POLICY "Admins can update registrations"
  ON public.challenge_registrations FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
```

**Email template** will be a well-structured HTML email with:
- Dark background (#1a1d24), gold accent (#c4952a), green CTA (#00ff00)
- App store buttons linking to Stridekick iOS/Android
- Challenge code `J5WOPZ` prominently displayed
- Direct join link: `https://link.stridekick.com/join?groupCode=J5WOPZ`

**Admin edit flow**: Each editable cell uses inline `<Select>` or `<Input>` components. Changes are saved via `supabase.from('challenge_registrations').update({...}).eq('id', id)` with `react-query` invalidation. The "Resend Email" button calls `supabase.functions.invoke('send-onboarding-email', { body: { registration_id } })`.

