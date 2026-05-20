import { HeartHandshake, BookOpen, Home, Stethoscope, WalletCards, UtensilsCrossed, Activity } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { Card, Container, SectionHeading, Button, Badge } from "@/components/ui";
import { donationTiers } from "@/lib/data";
import Link from "next/link";

export const metadata = createMetadata({ title: "Sponsor a Student", path: "/sponsor" });

const tiers = [
  { icon: BookOpen, title: "Education", description: "Books, coaching, braille, and tuition support." },
  { icon: Home, title: "Accommodation", description: "Hostel and daily living expenses." },
  { icon: Stethoscope, title: "Healthcare", description: "Medicines, checkups, and emergency support." },
  { icon: Activity, title: "Assistive devices", description: "Mobility, readers, and accessible technology." },
  { icon: UtensilsCrossed, title: "Meals", description: "Nutrition and meal support." },
  { icon: WalletCards, title: "Flexible sponsorship", description: "Monthly, quarterly, or yearly commitment options." }
];

export default function SponsorPage() {
  return (
    <Container className="py-16 space-y-12">
      <SectionHeading eyebrow="Sponsor a student" title="Choose a sponsorship tier that matches your giving plan" description="Transparent impact stories help donors see exactly how their support improves a student’s daily life and long-term future." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {tiers.map((item) => (
          <Card key={item.title} className="space-y-3">
            <item.icon className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="text-sm leading-7 text-muted-foreground">{item.description}</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {donationTiers.map((tier) => (
          <Card key={tier.name} className="space-y-3">
            <Badge>{tier.name}</Badge>
            <h3 className="text-2xl font-semibold">₹{tier.amount.toLocaleString("en-IN")}</h3>
            <p className="text-sm text-muted-foreground">Best suited for recurring support.</p>
            <Button asChild variant="outline"><Link href="/donate">Sponsor this tier</Link></Button>
          </Card>
        ))}
      </div>
      <Card className="flex flex-col gap-4 bg-primary text-primary-foreground md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] opacity-90">Campaign focused</p>
          <h2 className="mt-2 text-2xl font-semibold">Become a sponsor and receive updates, receipts, and impact reports.</h2>
        </div>
        <Button asChild variant="secondary"><Link href="/donate">Start sponsorship</Link></Button>
      </Card>
    </Container>
  );
}

