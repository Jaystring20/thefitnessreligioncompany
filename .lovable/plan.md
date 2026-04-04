

# Sanity Studio Access & Content Management

## How Sanity Studio Works

Sanity Studio is a **separate web application** — it's not something you embed inside your React app. It runs at its own URL (either hosted by Sanity or self-hosted). Think of it like WordPress's admin panel, but for your site's content.

**Your site** (thefitnessreligioncompany.lovable.app) fetches content FROM Sanity via API. **Sanity Studio** is where you and your client log in to edit that content visually.

## Access Options

There are **two ways** to access Sanity Studio:

### Option A: Sanity-Hosted Studio (Recommended)
- Sanity automatically provides a hosted studio at: `https://4r26covg.sanity.studio`
- You deploy your studio config there (schemas are already deployed)
- Your client gets a Sanity account and you invite them to the project
- No code changes needed in your app

### Option B: Link from Your Admin Dashboard
- Add a button/card in your `/admin` dashboard that opens the Sanity Studio URL in a new tab
- This gives admins a convenient shortcut without embedding anything
- You can NOT embed Sanity Studio inside an iframe (security restrictions)

## How to Give Your Client Access

1. **Go to** [sanity.io/manage](https://sanity.io/manage) → select project `4r26covg`
2. **Members** → **Invite member** → enter your client's email
3. **Choose role**:
   - **Editor** — can create, edit, and publish content (recommended for clients)
   - **Viewer** — read-only access
   - **Admin** — full access including schema and settings
4. Your client creates a free Sanity account and accepts the invite
5. They access the studio at `https://4r26covg.sanity.studio` to manage content

## What I'll Build

1. **Add a "Content Studio" card** to your `/admin` dashboard that links to the Sanity Studio URL (opens in new tab)
2. **Optionally add a "Content Studio" link** in your admin sidebar/header for quick access
3. This keeps your admin area as the central hub — admins click through to Sanity for content editing

## Content Management Workflow

```text
Your Client (Editor)              Your Site
┌─────────────────────┐          ┌──────────────────┐
│  Sanity Studio      │          │  Lovable App     │
│  ─────────────────  │  API     │  ──────────────  │
│  Edit Hero text     │ ──────►  │  HeroSection     │
│  Add FAQ items      │          │  FAQSection      │
│  Upload images      │          │  PrizeSection    │
│  Drag & drop blocks │          │  etc.            │
└─────────────────────┘          └──────────────────┘
```

- Client edits content in Sanity Studio (rich text, images, drag-and-drop)
- Your site automatically picks up changes (via the `useSanityContent` hook already built)
- No code deployments needed for content updates

## Files to Change

- `src/pages/admin/AdminDashboard.tsx` — add "Content Studio" card linking to Sanity Studio URL
- Optionally update Header admin dropdown to include a "Content Studio" link

## Summary

- Sanity Studio is a separate app, not embedded in yours
- Invite your client as an **Editor** on sanity.io/manage
- Add a convenient link from your admin dashboard to the studio
- Content changes in Sanity automatically appear on your site

