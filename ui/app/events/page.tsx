import Link from "next/link";
import type { Route } from "next";
import { CalendarDays, MapPin, Star } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { events } from "@/lib/data";
import { Card, Container, SectionHeading, Badge, Button } from "@/components/ui";

export const metadata = createMetadata({ title: "Events", path: "/events" });

export default function EventsPage() {
  const upcoming = events;
  const past = [
    { title: "Inclusive Arts Day", date: "2026-03-18", summary: "Students shared music, painting, and storytelling with families and donors." },
    { title: "Volunteer Orientation", date: "2026-02-10", summary: "New volunteers learned accessibility practices and program safety basics." }
  ];

  return (
    <Container className="py-16 space-y-16">
      <section className="space-y-6">
        <SectionHeading eyebrow="Events" title="Programs, registrations, galleries, and volunteer signups" description="Use this section to manage education, healthcare, sports, cultural activities, workshops, and fun community gatherings." />
        <div className="grid gap-4 lg:grid-cols-3">
          {upcoming.map((event) => (
            <Card key={event.slug} className="space-y-4">
              <Badge>{event.category}</Badge>
              <h2 className="text-2xl font-semibold">{event.title}</h2>
              <p className="text-sm leading-7 text-muted-foreground">{event.description}</p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4" /> {event.date}</p>
                <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {event.location}</p>
              </div>
              <div className="flex gap-2">
                <Button asChild variant="outline" size="sm"><Link href={`/events/${event.slug}` as Route}>Details</Link></Button>
                <Button asChild size="sm"><Link href={{ pathname: `/events/${event.slug}` as Route, hash: "register" }}>Register</Link></Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading eyebrow="Past events" title="Recent highlights" />
        <div className="grid gap-4 md:grid-cols-2">
          {past.map((item) => (
            <Card key={item.title} className="space-y-3">
              <Star className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <p className="text-sm text-muted-foreground">{item.date}</p>
              <p className="text-sm leading-7 text-muted-foreground">{item.summary}</p>
            </Card>
          ))}
        </div>
      </section>
    </Container>
  );
}

