

# Separate Admin Login + Integrate Sanity CMS

## Overview

Two changes: (1) Create a hidden `/admin-login` route for admin access, keeping the regular `/auth` for community users only. (2) Replace the current basic content manager with Sanity CMS for a professional editing experience with media uploads, drag-and-drop, live preview, and visual block editing.

## Part 1: Separate Admin vs Community Auth

### What changes
- **Remove** the "Sign In" button from the header — community users sign in via `/auth` (linked from Community page CTAs)
- **Create `/admin-login`** — a dedicated, unlisted route with admin-branded login form
- After admin login, auto-redirect to `/admin` dashboard
- After community login, redirect to `/community` as it does now
- The `/admin-login` URL is shared privately with admin team only — not linked anywhere on the site

### Files affected
- `src/pages/AdminLogin.tsx` — new page, same `AuthForm` but with admin branding and redirect to `/admin`
- `src/components/Header.tsx` — remove the Sign In/Sign Out buttons added previously; keep the admin shield icon for logged-in admins
- `src/App.tsx` — add `/admin-login` route

## Part 2: Sanity CMS Integration

### Prerequisites
- You need a Sanity account and project (free tier available at sanity.io)
- Sanity is a hosted, external CMS — you manage content at `your-project.sanity.studio` (a separate web app with full visual editing, media library, drag-and-drop, etc.)
- Your site fetches content from Sanity's API at runtime

### What changes
- **Connect Sanity MCP** to retrieve your project ID and configure CORS
- **Install** `@sanity/client` and `@sanity/image-url` packages
- **Create** `src/integrations/sanity/client.ts` — Sanity client config
- **Update site sections** (Hero, FAQs, Testimonials, Prizes, etc.) to fetch from Sanity instead of the current `site_content` database table
- **Keep the current DB CMS as fallback** — if Sanity content isn't available, fall back to existing database content so nothing breaks during transition

### How Sanity works vs current CMS
| Feature | Current (DB-based) | Sanity |
|---|---|---|
| Editing UI | Basic form fields at `/admin/content` | Full visual studio with rich text, media uploads, live preview |
| Media | Paste URLs manually | Built-in media library with drag-and-drop |
| Non-technical editors | Need admin account on your site | Separate Sanity Studio login, purpose-built for editors |
| Content structure | Fixed JSON fields | Flexible schema with blocks, references, arrays |
| Cost | Free (uses your database) | Free tier (3 users, 500K API requests/month) |

### Setup flow
1. I connect the Sanity MCP connector to get your project details
2. Install SDK packages
3. Create the Sanity client
4. Add CORS origins for your preview and published URLs
5. Gradually migrate sections to pull from Sanity, starting with FAQs and Hero

## Steps Summary

1. Create `/admin-login` page with admin branding
2. Update Header to remove public sign-in buttons
3. Add route in App.tsx
4. Connect Sanity MCP connector
5. Install Sanity packages and create client
6. Configure CORS for your domains
7. Update content-fetching hooks to query Sanity with DB fallback

