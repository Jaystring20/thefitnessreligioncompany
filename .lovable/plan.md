

# Add "Fitness Open Day & Medical Outreach" Event

## Overview

Add a new upcoming event to the Events Hub and create a dedicated detail page for the **Fitness Open Day & Medical Outreach** -- a F.R.E.E. (Fitness Religion Experiential Event) powered by **Vaib** and **EHA Clinics**, happening **February 28, 2026 at 8:00 AM** at **Novare Mall, Sangotedo, Lekki, Lagos**.

## What Gets Built

### 1. Copy the uploaded flyer image
- Save `Fitness_vaib.jpeg` to `src/assets/events/fitness-open-day-flyer.jpg` for use as the event card image and on the detail page.

### 2. New Detail Page: `src/pages/FitnessOpenDay.tsx`
A dedicated event page (similar to the Brit Mini Marathon page) with:
- **Hero**: "FITNESS OPEN DAY & MEDICAL OUTREACH" with subtitle "February 28, 2026 -- Novare Mall, Lagos"
- **Back to Events** navigation link
- **Event Summary**: Description of the event as a community-driven fitness and wellness experience powered by Vaib and EHA Clinics (JCI Accredited)
- **Featuring Section**: Visual list of activities -- Workout, Games, Juice Bar, Health Check, Networking, and more
- **Event Details Card**: Date (Feb 28, 2026), Time (8:00 AM), Venue (Novare Mall, Sangotedo, Lekki, Lagos)
- **Flyer Display**: The uploaded event flyer shown prominently
- **Partners Strip**: Fitness Religion, EHA Clinics, and Vaib logos displayed together
- **CTA**: Register / Get Involved button linking to `/challenge#register`

### 3. Update Events Hub (`src/pages/Events.tsx`)
Add the new event to the `events` array as an upcoming event:
- Title: "Fitness Open Day & Medical Outreach"
- Date: "February 28, 2026"
- Location: "Novare Mall, Sangotedo, Lagos"
- Description: A fitness and wellness open day featuring workouts, games, health checks, and networking -- powered by Vaib and EHA Clinics.
- Status: `upcoming`
- Link: `/events/fitness-open-day`
- Image: The uploaded flyer

### 4. Add Route in `src/App.tsx`
Register `/events/fitness-open-day` route pointing to the new `FitnessOpenDay` page, wrapped in `<Layout>`.

## Files Changed

| File | Action |
|------|--------|
| `src/assets/events/fitness-open-day-flyer.jpg` | Create (copy uploaded image) |
| `src/pages/FitnessOpenDay.tsx` | Create |
| `src/pages/Events.tsx` | Edit (add to events array) |
| `src/App.tsx` | Edit (add route) |

