import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo";
import { events } from "@/lib/data";
import { Card, Container, SectionHeading } from "@/components/ui";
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
        <Card className="space-y-4">
          <SectionHeading eyebrow={event.category} title={event.title} description={event.description} />
          <p className="text-sm text-muted-foreground">Date: {event.date} · Venue: {event.location}</p>
          <p className="text-sm leading-7 text-muted-foreground">Admin can upload images, videos, captions, and mark this event as featured through the dashboard.</p>
        </Card>
        <div id="register">
          <SectionHeading eyebrow="Register" title="Event registration" description="Attendees and volunteers can register with a simple accessible form." />
          <div className="mt-6"><EventRegistrationForm eventSlug={event.slug} /></div>
        </div>
      </section>
    </Container>
  );
}

