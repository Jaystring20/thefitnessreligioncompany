

## Analysis of mooveexperience.ng

The external site (mooveexperience.ng) serves as the **official Main Event registration portal** for the 2004 M00VE Experience. Key findings:

**Registration form at /register collects:**
- Personal info (name, place of birth, nationality, height, weight)
- Contact details (WhatsApp phone, email, emergency contact)
- Activity preferences (Vibe Village activity, Bootcamp participation, workout frequency)
- 22km race participation (yes/no, marathon history)
- Health/medical info
- Experience add-ons (VR tour of 2004 Estate)
- Consent & privacy agreement

**Main Event activities featured:**
- 2004 Seconds Workout (33min 24sec mass workout)
- 22K 4 Glory Run (mini-marathon)
- Football, Movement & Play (5-a-side tournament)
- Create & Recover (Sip & Paint)
- Event schedule with registration verification, route info, VR estate tours
- 4 featured coaches (Steven, BiolaDance, Ennyfit, Teddy)

---

## Plan: Integrate External Registration Link

Since the Main Event registration lives on mooveexperience.ng/register, we need to update our site to **link out** to that external form instead of using our inline form for event registration.

### Changes

**1. Update FinalCTASection.tsx — Split into two CTAs**
- **Primary CTA**: Keep the inline Steps Challenge registration form (current behavior)
- **Secondary CTA**: Add a prominent "Register for Main Event" button that links externally to `https://www.mooveexperience.ng/register` (opens in new tab)
- Update the button text from "REGISTER FOR THE 2004 M00VE EXPERIENCE" to "REGISTER FOR STEPS CHALLENGE" for the inline form toggle
- Add a visually distinct external link button below for the Main Event

**2. Update RaceSection.tsx — Add external registration link**
- The 22K 4 Glory race CTA currently links to `/challenge#register`
- Change it to link to `https://www.mooveexperience.ng/register` (external) since race registration is handled on the Main Event form (which asks "Would you like to participate in the 22km race?")

**3. Update DDayActivitiesSection.tsx — Add external registration CTA**
- Any D-Day activity CTAs should point to the external registration

**4. Update Register.tsx page — Add Main Event registration redirect**
- Add a banner/card above or below the Steps Challenge form pointing users to `https://www.mooveexperience.ng/register` for Main Event registration

**5. Update FAQSection.tsx — Clarify registration paths**
- Update the FAQ answer about Main Event registration from "details will be announced separately" to include the actual link to mooveexperience.ng/register

### Files to modify:
- `src/components/sections/FinalCTASection.tsx` — split CTAs, rename Steps Challenge button
- `src/components/sections/RaceSection.tsx` — external link for race registration
- `src/components/sections/FAQSection.tsx` — add Main Event registration link
- `src/pages/Register.tsx` — add Main Event registration card/banner

