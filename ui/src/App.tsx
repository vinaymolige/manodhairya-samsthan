import type { ComponentType } from "react";
import { Badge, Button, Card, Container, SectionHeading } from "@/components/ui";
import { AppShell, DashboardShell } from "@/components/site-shell";
import { EventRegistrationForm } from "@/components/forms";
import { events, stories } from "@/lib/data";
import { usePathname } from "next/navigation";

import HomePage from "@/app/page";
import AboutPage from "@/app/about/page";
import ActivityPage from "@/app/activity/page";
import ContactPage from "@/app/contact/page";
import DonatePage from "@/app/donate/page";
import EventsPage from "@/app/events/page";
import GalleryPage from "@/app/gallery/page";
import HealthPage from "@/app/health/page";
import PrivacyPage from "@/app/privacy/page";
import SponsorPage from "@/app/sponsor/page";
import StoriesPage from "@/app/stories/page";
import TermsPage from "@/app/terms/page";
import VolunteerPage from "@/app/volunteer/page";
import LoginPage from "@/app/auth/login/page";
import NotFoundPage from "@/app/not-found";
import AdminPage from "@/app/admin/page";
import AdminCampaignsPage from "@/app/admin/campaigns/page";
import AdminCertificatesPage from "@/app/admin/certificates/page";
import AdminDonationsPage from "@/app/admin/donations/page";
import AdminEventsPage from "@/app/admin/events/page";
import AdminGalleryPage from "@/app/admin/gallery/page";
import AdminNotificationsPage from "@/app/admin/notifications/page";
import AdminReportsPage from "@/app/admin/reports/page";
import AdminSettingsPage from "@/app/admin/settings/page";
import AdminUsersPage from "@/app/admin/users/page";
import AdminVolunteersPage from "@/app/admin/volunteers/page";

const PUBLIC_ROUTES: Record<string, ComponentType> = {
  "/": HomePage,
  "/about": AboutPage,
  "/activity": ActivityPage,
  "/contact": ContactPage,
  "/donate": DonatePage,
  "/events": EventsPage,
  "/gallery": GalleryPage,
  "/health": HealthPage,
  "/privacy": PrivacyPage,
  "/sponsor": SponsorPage,
  "/stories": StoriesPage,
  "/terms": TermsPage,
  "/volunteer": VolunteerPage,
  "/auth/login": LoginPage
};

const ADMIN_ROUTES: Record<string, { title: string; component: ComponentType }> = {
  "/admin": { title: "Operations overview", component: AdminPage },
  "/admin/campaigns": { title: "Campaigns", component: AdminCampaignsPage },
  "/admin/certificates": { title: "Certificates", component: AdminCertificatesPage },
  "/admin/donations": { title: "Donations", component: AdminDonationsPage },
  "/admin/events": { title: "Events", component: AdminEventsPage },
  "/admin/gallery": { title: "Gallery", component: AdminGalleryPage },
  "/admin/notifications": { title: "Notifications", component: AdminNotificationsPage },
  "/admin/reports": { title: "Reports", component: AdminReportsPage },
  "/admin/settings": { title: "Settings", component: AdminSettingsPage },
  "/admin/users": { title: "Users", component: AdminUsersPage },
  "/admin/volunteers": { title: "Volunteers", component: AdminVolunteersPage }
};

function normalizePathname(pathname: string) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/$/, "");
}

function EventDetailsRoute({ slug }: { slug: string }) {
  const event = events.find((item) => item.slug === slug);
  if (!event) return <NotFoundPage />;

  return (
    <Container className="py-16 space-y-10">
      <section className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
        <Card className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{event.category}</Badge>
            {event.featured ? <Badge className="bg-primary/10 text-primary">Featured</Badge> : null}
          </div>
          <SectionHeading eyebrow={event.category} title={event.title} description={event.description} />
          <p className="text-sm text-muted-foreground">Date: {event.date} · Venue: {event.location}</p>
          <p className="text-sm leading-7 text-muted-foreground">This event page can be extended with photo albums, video highlights, volunteer shifts, attendance lists, and downloadable programs from the admin dashboard.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Card className="space-y-2 border-dashed bg-muted/30 p-4">
              <h2 className="font-semibold">What to expect</h2>
              <p className="text-sm text-muted-foreground">Inclusive participation, accessible arrangements, and a warm student-first atmosphere.</p>
            </Card>
            <Card className="space-y-2 border-dashed bg-muted/30 p-4">
              <h2 className="font-semibold">Admin actions</h2>
              <p className="text-sm text-muted-foreground">Feature event, add media, publish updates, and track registrations.</p>
            </Card>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="button">Share event</Button>
            <Button type="button" variant="outline">Add to calendar</Button>
          </div>
        </Card>
        <div id="register">
          <SectionHeading eyebrow="Register" title="Event registration" description="Attendees and volunteers can register with a simple accessible form." />
          <div className="mt-6"><EventRegistrationForm eventSlug={event.slug} /></div>
        </div>
      </section>
    </Container>
  );
}

function StoryDetailsRoute({ slug }: { slug: string }) {
  const story = stories.find((item) => item.slug === slug);
  if (!story) return <NotFoundPage />;

  return (
    <Container className="py-16">
      <Card className="space-y-6 max-w-4xl">
        <SectionHeading eyebrow="Student story" title={story.title} description={story.summary} />
        <div className="rounded-3xl bg-muted p-6 text-sm leading-7 text-muted-foreground">
          Full story content can include before-and-after details, audio narration, donor quotes, and accessible media descriptions.
        </div>
        <p className="text-sm text-muted-foreground">Published by {story.author} on {story.publishedAt}</p>
      </Card>
    </Container>
  );
}

export default function App() {
  const pathname = normalizePathname(usePathname());

  if (pathname.startsWith("/admin")) {
    const adminRoute = ADMIN_ROUTES[pathname] ?? ADMIN_ROUTES["/admin"];
    const Page = adminRoute.component;
    return (
      <DashboardShell title={adminRoute.title}>
        <Page />
      </DashboardShell>
    );
  }

  if (pathname.startsWith("/events/") && pathname !== "/events") {
    const slug = pathname.split("/").filter(Boolean)[1] || "";
    return (
      <AppShell>
        <EventDetailsRoute slug={slug} />
      </AppShell>
    );
  }

  if (pathname.startsWith("/stories/") && pathname !== "/stories") {
    const slug = pathname.split("/").filter(Boolean)[1] || "";
    return (
      <AppShell>
        <StoryDetailsRoute slug={slug} />
      </AppShell>
    );
  }

  const PublicPage = PUBLIC_ROUTES[pathname] ?? NotFoundPage;
  return (
    <AppShell>
      <PublicPage />
    </AppShell>
  );
}

