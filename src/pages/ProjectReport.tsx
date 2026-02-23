import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FilePdf, CheckCircle, Database, Shield, Code, Broadcast, UserCircle, ChartBar, Devices, Lightning } from "@phosphor-icons/react";
import logo from "@/assets/logos/fitness-religion-logo-transparent.png";

const handlePrint = () => window.print();

/* ─── Data ─── */

const routes = [
  { name: "Home", path: "/", desc: "Landing page with 10+ animated sections", sections: 10 },
  { name: "Challenge", path: "/challenge", desc: "30-Day Fitness Challenge with registration", sections: 14 },
  { name: "Events Hub", path: "/events", desc: "Events listing & navigation", sections: 4 },
  { name: "Brit Mini Marathon", path: "/events/brit-mini-marathon", desc: "Dedicated marathon event page", sections: 8 },
  { name: "About FR", path: "/about", desc: "About Fitness Religion with manifesto", sections: 6 },
  { name: "About M00VE", path: "/about-moove", desc: "About 2004 M00VE platform", sections: 5 },
  { name: "Sponsors", path: "/sponsors", desc: "Partner & sponsor showcase", sections: 3 },
  { name: "Leaderboard", path: "/leaderboard", desc: "Challenge rankings & progress tracking", sections: 3 },
  { name: "Contact", path: "/contact", desc: "Contact form with edge function email", sections: 2 },
  { name: "Gallery", path: "/gallery", desc: "55+ photo & video media gallery", sections: 3 },
  { name: "Community Hub", path: "/community", desc: "Filterable community hubs directory", sections: 3 },
  { name: "Hub Detail", path: "/community/:slug", desc: "Individual hub with join/leave", sections: 2 },
  { name: "Auth", path: "/auth", desc: "Login & signup with email verification", sections: 1 },
  { name: "Admin Dashboard", path: "/admin", desc: "KPI cards with aggregate counts", sections: 1 },
  { name: "Admin Registrations", path: "/admin/registrations", desc: "Challenge registration management", sections: 1 },
  { name: "Admin Hubs", path: "/admin/hubs", desc: "Community hub management", sections: 1 },
  { name: "Admin Users", path: "/admin/users", desc: "User profile management", sections: 1 },
  { name: "Admin Contacts", path: "/admin/contacts", desc: "Contact submission inbox", sections: 1 },
];

const pageSections: Record<string, string[]> = {
  "Home (Index)": [
    "HeroSection — Full-screen animated hero with CTA",
    "PartnersBar — Scrolling partner logos",
    "ProblemSection — Problem statement with stats",
    "SolutionSection — Platform solution overview",
    "HowItWorksSection — 3-step process",
    "BenefitsSection — Feature grid",
    "ActivitiesSection — Activity cards with images",
    "TestimonialsSection — Social proof carousel",
    "FAQSection — Expandable FAQ accordion",
    "FinalCTASection — Closing call-to-action",
  ],
  "Challenge": [
    "HeroSection — Cinematic hero with countdown timer",
    "ManifestoSection — Video manifesto with dialog player",
    "PartnersBar — Sponsor logos",
    "CultureStatementSection — Brand culture statement",
    "FounderSection — Coach Graham profile",
    "BeforeAfterTransformation — Visual transformation slider",
    "TechEnabledDemo — Tech integration showcase",
    "LeaderboardPreview — Live leaderboard snippet",
    "CommunitySection — Community gallery grid",
    "PrizeSection — Prize breakdown",
    "InlineRegistrationForm — Multi-step registration",
    "StatCounter — Animated statistics",
    "CountdownTimer — Event countdown",
    "ManifestoVideoDialog — Full-screen video modal",
  ],
  Gallery: [
    "Category-filtered photo grid (55+ images)",
    "Video gallery section (6+ videos)",
    "Animated tile fade-in system",
  ],
  Events: [
    "InnerPageHero — Events hero banner",
    "Event cards with routing",
    "Brit Mini Marathon — Dedicated sub-page (8 sections)",
    "Event venue map integration",
  ],
  "Community Hub": [
    "CategoryFilter — Hub type filtering",
    "HubCard — Hub preview cards",
    "MemberCard — Member profile cards",
    "Join/Leave membership actions",
  ],
  "Admin Dashboard": [
    "KPI summary cards (4 metrics)",
    "AdminRegistrations — Full registration table",
    "AdminHubs — Hub management table",
    "AdminUsers — User profiles table",
    "AdminContacts — Contact inbox table",
  ],
};

const dbTables = [
  { name: "challenge_registrations", cols: 15, purpose: "Stores all 30-Day Challenge sign-ups with demographics & preferences" },
  { name: "community_hubs", cols: 10, purpose: "Community hub directory with categories, locations & verification status" },
  { name: "community_memberships", cols: 4, purpose: "Many-to-many join table linking users to community hubs" },
  { name: "contact_submissions", cols: 7, purpose: "Contact form submissions with interest tagging" },
  { name: "profiles", cols: 5, purpose: "User profiles with display name, avatar & bio" },
  { name: "user_roles", cols: 4, purpose: "Role-based access control (admin / moderator / user)" },
  { name: "rate_limit_logs", cols: 4, purpose: "IP-based rate limiting for edge function endpoints" },
];

const pwaFeatures = [
  { feature: "Service Worker", detail: "Offline caching with Workbox via vite-plugin-pwa" },
  { feature: "Web App Manifest", detail: "Custom icons (192×512), theme color, standalone display" },
  { feature: "Android Install Prompt", detail: "Native beforeinstallprompt event handling" },
  { feature: "iOS Install Banner", detail: "Custom PWAInstallBanner with Safari instructions" },
  { feature: "Offline Support", detail: "Precached assets serve when network is unavailable" },
  { feature: "Bottom Navigation", detail: "Mobile-first persistent nav bar with safe-area padding" },
  { feature: "Responsive Design", detail: "Mobile-first with Tailwind breakpoints, tested across devices" },
];

const techStack = [
  { name: "React 18", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Vite", category: "Build" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Supabase", category: "Backend" },
  { name: "Radix UI", category: "Components" },
  { name: "TanStack Query", category: "Data" },
  { name: "React Router v6", category: "Routing" },
  { name: "Framer Motion concepts", category: "Animation" },
  { name: "Phosphor Icons", category: "Icons" },
  { name: "Hugeicons", category: "Icons" },
  { name: "Zod", category: "Validation" },
  { name: "React Hook Form", category: "Forms" },
  { name: "Recharts", category: "Charts" },
  { name: "vite-plugin-pwa", category: "PWA" },
];

/* ─── Component ─── */

const ProjectReport = () => {
  return (
    <div className="report-container max-w-5xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      {/* ── Cover ── */}
      <section className="text-center mb-12 print:mb-8">
        <img src={logo} alt="Fitness Religion" className="h-20 mx-auto mb-6 print:h-16" />
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
          Fitness Religion PWA
        </h1>
        <p className="text-xl text-muted-foreground mb-1">Project Deliverables Report</p>
        <p className="text-sm text-muted-foreground mb-6">
          Prepared: {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
        </p>
        <Button onClick={handlePrint} size="lg" className="no-print gap-2">
          <FilePdf size={20} weight="duotone" />
          Download as PDF
        </Button>
      </section>

      <Separator className="mb-10 print:mb-6" />

      {/* ── Executive Summary ── */}
      <section className="mb-12 page-break">
        <SectionHeading icon={<Lightning size={24} weight="duotone" />} title="Executive Summary" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-6">
          {[
            { label: "Routes", value: "18" },
            { label: "Sections", value: "50+" },
            { label: "DB Tables", value: "7" },
            { label: "Edge Functions", value: "2" },
            { label: "Components", value: "37+" },
          ].map((s) => (
            <Card key={s.label} className="text-center">
              <CardContent className="pt-6">
                <p className="text-3xl font-bold text-primary">{s.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-muted-foreground leading-relaxed">
          A fully-featured Progressive Web App built for Fitness Religion — encompassing event management,
          community hubs, challenge registration with a multi-step form, real-time leaderboard infrastructure,
          admin dashboards, role-based authentication, analytics tracking, and offline-capable PWA deployment.
        </p>
      </section>

      {/* ── Pages & Routes ── */}
      <section className="mb-12 page-break">
        <SectionHeading icon={<Broadcast size={24} weight="duotone" />} title="Pages & Routes Inventory" />
        <p className="text-sm text-muted-foreground mb-4">18 unique routes — 14 public, 4 admin-protected</p>
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Page</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead className="hidden sm:table-cell">Description</TableHead>
                  <TableHead className="text-right">Sections</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {routes.map((r) => (
                  <TableRow key={r.path}>
                    <TableCell className="font-medium">{r.name}</TableCell>
                    <TableCell><code className="text-xs bg-muted px-1.5 py-0.5 rounded">{r.path}</code></TableCell>
                    <TableCell className="hidden sm:table-cell text-muted-foreground text-sm">{r.desc}</TableCell>
                    <TableCell className="text-right">{r.sections}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>

      {/* ── Section Breakdown ── */}
      <section className="mb-12 page-break">
        <SectionHeading icon={<Code size={24} weight="duotone" />} title="Section-by-Section Breakdown" />
        <Accordion type="multiple" className="mt-4 print-expand">
          {Object.entries(pageSections).map(([page, sections]) => (
            <AccordionItem key={page} value={page}>
              <AccordionTrigger className="text-base">
                {page} <Badge variant="secondary" className="ml-2">{sections.length}</Badge>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-1.5">
                  {sections.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle size={16} weight="duotone" className="text-primary mt-0.5 shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* ── PWA Capabilities ── */}
      <section className="mb-12 page-break">
        <SectionHeading icon={<Devices size={24} weight="duotone" />} title="PWA Capabilities" />
        <div className="grid sm:grid-cols-2 gap-3 mt-4">
          {pwaFeatures.map((f) => (
            <Card key={f.feature}>
              <CardContent className="flex items-start gap-3 pt-4 pb-4">
                <CheckCircle size={20} weight="duotone" className="text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-sm">{f.feature}</p>
                  <p className="text-xs text-muted-foreground">{f.detail}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Backend Infrastructure ── */}
      <section className="mb-12 page-break">
        <SectionHeading icon={<Database size={24} weight="duotone" />} title="Backend Infrastructure" />

        <h3 className="font-semibold mt-6 mb-3">Database Tables (7)</h3>
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Table</TableHead>
                  <TableHead className="text-right">Columns</TableHead>
                  <TableHead className="hidden sm:table-cell">Purpose</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dbTables.map((t) => (
                  <TableRow key={t.name}>
                    <TableCell><code className="text-xs bg-muted px-1.5 py-0.5 rounded">{t.name}</code></TableCell>
                    <TableCell className="text-right">{t.cols}</TableCell>
                    <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{t.purpose}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <h3 className="font-semibold mt-6 mb-3">Edge Functions (2)</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-base">register-challenge</CardTitle></CardHeader>
            <CardContent><p className="text-sm text-muted-foreground">Handles challenge registration with validation, rate limiting, and confirmation email via Resend.</p></CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-base">contact-form</CardTitle></CardHeader>
            <CardContent><p className="text-sm text-muted-foreground">Processes contact submissions with email notification, interest tagging, and rate limiting.</p></CardContent>
          </Card>
        </div>

        <h3 className="font-semibold mt-6 mb-3">Security</h3>
        <ul className="space-y-1.5">
          {[
            "Row Level Security (RLS) enabled on all tables",
            "Role-based access control via user_roles table & has_role() function",
            "IP-based rate limiting on public endpoints",
            "Email verification required before sign-in",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
              <Shield size={16} weight="duotone" className="text-primary mt-0.5 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* ── Auth & Admin ── */}
      <section className="mb-12 page-break">
        <SectionHeading icon={<UserCircle size={24} weight="duotone" />} title="Authentication & Admin" />
        <div className="mt-4 space-y-4">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-base">Authentication System</CardTitle></CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-1">
              <p>• Email/password signup & login with email verification</p>
              <p>• Session management via Supabase Auth with JWT tokens</p>
              <p>• Protected routes redirect unauthenticated users to /auth</p>
              <p>• Custom useAuth() and useAdmin() hooks for access control</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-base">Admin Dashboard (4 pages)</CardTitle></CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-1">
              <p>• <strong>Dashboard</strong> — KPI cards with live aggregate counts from all tables</p>
              <p>• <strong>Registrations</strong> — Full table of challenge sign-ups with all demographics</p>
              <p>• <strong>Community Hubs</strong> — Hub management with member counts & verification status</p>
              <p>• <strong>Users</strong> — User profile directory with join dates</p>
              <p>• <strong>Contacts</strong> — Contact form submission inbox with interest badges</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ── Component Library ── */}
      <section className="mb-12 page-break">
        <SectionHeading icon={<Code size={24} weight="duotone" />} title="Component Library" />
        <p className="text-sm text-muted-foreground mt-2 mb-4">37+ custom components and 5 custom hooks built for this project.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-base">Custom Hooks (5)</CardTitle></CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-1">
              <p>• <code className="bg-muted px-1 rounded">useAuth</code> — Authentication state & user session</p>
              <p>• <code className="bg-muted px-1 rounded">useAdmin</code> — Admin role verification</p>
              <p>• <code className="bg-muted px-1 rounded">useScrollAnimation</code> — Intersection Observer animations</p>
              <p>• <code className="bg-muted px-1 rounded">useMobile</code> — Responsive breakpoint detection</p>
              <p>• <code className="bg-muted px-1 rounded">useToast</code> — Toast notification system</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-base">Key Components</CardTitle></CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-1">
              <p>• <code className="bg-muted px-1 rounded">InlineRegistrationForm</code> — Multi-step challenge registration</p>
              <p>• <code className="bg-muted px-1 rounded">ManifestoVideoDialog</code> — Full-screen video modal</p>
              <p>• <code className="bg-muted px-1 rounded">CountdownTimer</code> — Live event countdown</p>
              <p>• <code className="bg-muted px-1 rounded">BeforeAfterTransformation</code> — Visual slider</p>
              <p>• <code className="bg-muted px-1 rounded">LeaderboardPreview</code> — Rankings table</p>
              <p>• <code className="bg-muted px-1 rounded">PWAInstallBanner</code> — Cross-platform install prompt</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ── Analytics ── */}
      <section className="mb-12 page-break">
        <SectionHeading icon={<ChartBar size={24} weight="duotone" />} title="Analytics & Tracking" />
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-base">Google Tag Manager</CardTitle></CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              GTM container integrated for page views, event tracking, and conversion measurement across all routes.
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-base">Meta Pixel</CardTitle></CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Facebook/Meta Pixel installed for audience targeting, registration conversion tracking, and retargeting campaigns.
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <section className="mb-12 page-break">
        <SectionHeading icon={<Lightning size={24} weight="duotone" />} title="Tech Stack" />
        <div className="flex flex-wrap gap-2 mt-4">
          {techStack.map((t) => (
            <Badge key={t.name} variant="outline" className="text-sm py-1.5 px-3">
              {t.name}
              <span className="ml-1.5 text-xs text-muted-foreground">({t.category})</span>
            </Badge>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <Separator className="mb-6" />
      <p className="text-center text-xs text-muted-foreground pb-8">
        © {new Date().getFullYear()} Fitness Religion × 2004 M00VE — Built with Lovable
      </p>
    </div>
  );
};

/* ─── Helpers ─── */

const SectionHeading = ({ icon, title }: { icon: React.ReactNode; title: string }) => (
  <div className="flex items-center gap-3">
    <span className="text-primary">{icon}</span>
    <h2 className="text-2xl font-bold text-foreground">{title}</h2>
  </div>
);

export default ProjectReport;
