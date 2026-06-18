import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo";
import { events } from "@/lib/data";
import { Card, Container, SectionHeading, Badge, Button } from "@/components/ui";
import { EventRegistrationForm } from "@/components/forms";

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

type EventPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: EventPageProps) {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);
  return createMetadata({ title: event?.title || "Event", path: `/events/${slug}` });
}

export default async function EventDetailsPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);
  if (!event) return notFound();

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

