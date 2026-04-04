

# Full CMS Admin Dashboard

## What We're Building

A database-driven content management system accessible from the existing `/admin` dashboard, allowing the client to edit all website content (text, dates, FAQs, testimonials, prizes, images, etc.) without touching code.

## Architecture

**Approach**: Store all editable content as JSON blobs in a `site_content` table, keyed by section name. Each section component fetches its content from the database at runtime, falling back to hardcoded defaults if no database entry exists. The admin dashboard gets a new "Content Manager" section to edit each content block via forms.

```text
┌─────────────────────┐       ┌──────────────────┐
│  Admin Dashboard     │       │  site_content    │
│  /admin/content      │──────▶│  table           │
│  (edit forms)        │       │  key: "hero"     │
│                      │       │  content: {...}  │
└─────────────────────┘       └──────────────────┘
                                       │
                              ┌────────▼────────┐
                              │ Frontend sections│
                              │ HeroSection      │
                              │ FAQSection        │
                              │ PrizeSection etc. │
                              └─────────────────┘
```

## Database

**New table: `site_content`**

| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK, default `gen_random_uuid()` |
| section_key | text | Unique, e.g. `"hero"`, `"faqs"`, `"prizes"` |
| content | jsonb | Section-specific JSON data |
| updated_at | timestamptz | Auto-updated |
| updated_by | uuid | FK to auth.users, nullable |

**RLS**: Public SELECT (content is public), admin-only INSERT/UPDATE/DELETE.

## Content Sections (13 editable blocks)

| Key | Editable Fields |
|-----|-----------------|
| `hero` | Subtitle text, badge text, countdown date, stats (registered count, day count), CTA labels, hero image URL |
| `faqs` | Array of {question, answer} pairs — add/remove/reorder |
| `prizes` | Array of {place, amount, label} |
| `testimonials` | Array of {quote, author, role, location} — add/remove |
| `challenge_breakdown` | Info cards, milestones, day count |
| `how_it_works` | Steps array {title, description} |
| `benefits` | Perks list, requirements list |
| `activities` | Activity cards {name, metric, tagline, image} |
| `dday` | Activities, schedule timeline, event date |
| `community` | Header text, CTA text |
| `manifesto` | Video URL, manifesto text |
| `download_app` | App store links, challenge code/link |
| `general` | Challenge dates, site-wide copy (used across multiple sections) |

## Implementation Steps

### 1. Create `site_content` table + RLS
- Migration with the table, unique constraint on `section_key`, RLS policies

### 2. Build content hook: `useSiteContent`
- `useSiteContent(sectionKey)` — React Query hook that fetches content and merges with hardcoded defaults
- Caches aggressively (content rarely changes)

### 3. Build Admin Content Editor (`/admin/content`)
- Sidebar/tab navigation listing all 13 sections
- Per-section form with appropriate inputs (text fields, textareas, array editors with add/remove/reorder)
- JSON array editor component for FAQ, testimonials, prizes (add row, delete row, drag reorder)
- Save button per section that upserts to `site_content`
- Image URL field (paste URL) for hero image and activity images

### 4. Update all 13 section components
- Import `useSiteContent` hook
- Replace hardcoded content with database values, keeping current values as defaults
- No visual changes — sections render identically but pull from database when content exists

### 5. Add "Content" card to Admin Dashboard
- New card on `/admin` linking to `/admin/content`
- Add route to `App.tsx`

## Technical Details

- **Fallback pattern**: Every section keeps its current hardcoded content as the default. Database content only overrides when present. This means the site works perfectly even with an empty `site_content` table.
- **Cache**: React Query with 5-minute stale time — content updates appear within minutes without page reload.
- **No breaking changes**: All existing functionality preserved. The CMS is purely additive.

