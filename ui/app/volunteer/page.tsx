import { CheckCircle2, Users2 } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { Container, SectionHeading, Card } from "@/components/ui";
import { VolunteerForm } from "@/components/forms";

export const metadata = createMetadata({ title: "Volunteer", path: "/volunteer" });

export default function VolunteerPage() {
  return (
    <Container className="py-16 space-y-10">
      <SectionHeading eyebrow="Volunteer" title="Join the volunteer community" description="A complete registration flow for teaching, reading assistance, events, medical support, fundraising, and transport assistance." />
      <div className="grid gap-8 lg:grid-cols-[1fr_0.75fr]">
        <VolunteerForm />
        <Card className="space-y-4">
          <h2 className="text-2xl font-semibold">After registration</h2>
          <ul className="space-y-3 text-sm leading-7 text-muted-foreground">
            <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 text-primary" /> Email confirmation sent automatically.</li>
            <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 text-primary" /> WhatsApp invite link shown after submission.</li>
            <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 text-primary" /> Admin review and approval workflow.</li>
            <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 text-primary" /> Hours tracking, certificates, and badges in the dashboard.</li>
          </ul>
          <div className="rounded-2xl bg-muted p-4 text-sm text-muted-foreground">
            <Users2 className="mb-2 h-5 w-5 text-primary" /> Volunteers are essential to teaching, event support, and companionship.
          </div>
        </Card>
      </div>
    </Container>
  );
}

