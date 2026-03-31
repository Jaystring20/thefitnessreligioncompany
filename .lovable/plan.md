

# Project Handover Report — PDF Document

## What We're Building

A professional, downloadable PDF handover document for the project owner. It will complement (not repeat) the existing `/project-report` deliverables report by focusing on **operational independence** — how the client manages, updates, and administers the website via GitHub without needing Lovable access.

## Document Structure

### Cover Page
- Fitness Religion branding, "Project Handover Guide", date, confidentiality note

### Section 1: Project Overview (1 page)
- Brief summary of what was built (high-level — references the deliverables report for full inventory)
- Live URL, GitHub repository link placeholder
- Tech stack summary (React, TypeScript, Vite, Tailwind, Supabase/Cloud backend)

### Section 2: GitHub Repository Guide (2 pages)
- How the codebase is organized (`src/pages/`, `src/components/`, `supabase/`, etc.)
- File naming conventions and where to find things
- How to clone, install dependencies (`npm install`), and run locally (`npm run dev`)
- How to make content changes (text, dates, images) — with specific file references
- How to push changes and deploy

### Section 3: Common Content Changes (1-2 pages)
- **Changing dates/text**: Which files contain event dates, challenge dates, copy
- **Updating images**: Where images live (`src/assets/`, `public/`)
- **Adding/removing pages**: How routing works in `App.tsx`
- **Modifying the registration form**: `InlineRegistrationForm.tsx`
- Quick-reference table: "I want to change X → edit this file"

### Section 4: Admin Access & User Management (1 page)
- How to access the admin dashboard (`/admin`)
- How admin roles work (the `user_roles` table, `has_role()` function)
- How to grant admin access to new users (SQL insert into `user_roles`)
- Current admin capabilities: registrations, hubs, users, contacts

### Section 5: Backend & Database (1 page)
- Supabase/Cloud backend overview (without exposing internal details)
- Database tables reference (summary from existing report)
- Edge functions: what they do, where they live
- Environment variables and secrets that need to be maintained
- How to access and manage the database going forward

### Section 6: Deployment & Hosting (1 page)
- Current hosting setup (Lovable publish)
- How to deploy independently from GitHub (Vercel, Netlify, or similar)
- Environment variables needed for independent hosting
- Custom domain setup considerations

### Section 7: Maintenance Checklist
- Regular tasks: updating challenge dates, monitoring registrations
- Security: keeping dependencies updated
- Backup considerations

## Technical Approach

- Generate the PDF using ReportLab (Python) with professional styling
- Use the project's dark/fitness branding colors
- Output to `/mnt/documents/Fitness_Religion_Handover_Report.pdf`
- Visual QA via `pdftoppm` conversion

