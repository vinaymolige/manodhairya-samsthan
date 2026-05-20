import { Ambulance, HeartPulse, Stethoscope } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { Card, Container, SectionHeading } from "@/components/ui";

export const metadata = createMetadata({ title: "Health Support", path: "/health" });

export default function HealthPage() {
  return (
    <Container className="py-16 space-y-10">
      <SectionHeading eyebrow="Health support" title="Medical camps, emergency support, and volunteer doctors" description="Healthcare programs can be managed from the dashboard with donors, sponsors, schedules, and case notes." />
      <div className="grid gap-4 md:grid-cols-3">
        {[
          [Stethoscope, "Medical camps", "Routine checkups, eye care, and specialist referrals."],
          [HeartPulse, "Emergency health fund", "Fast assistance for urgent medication or treatment."],
          [Ambulance, "Volunteer doctors", "Specialists who guide the health program and student care."]
        ].map(([Icon, title, text]) => (
          <Card key={title as string} className="space-y-3">
            <Icon className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-semibold">{title as string}</h2>
            <p className="text-sm leading-7 text-muted-foreground">{text as string}</p>
          </Card>
        ))}
      </div>
    </Container>
  );
}

