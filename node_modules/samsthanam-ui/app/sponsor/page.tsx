import { HeartHandshake, BookOpen, Home, Stethoscope, Activity, UtensilsCrossed } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { Card, Container, SectionHeading, Button } from "@/components/ui";
import Link from "next/link";

export const metadata = createMetadata({ title: "Sponsor a Student", path: "/sponsor" });

const supportAreas = [
  { icon: BookOpen, title: "Education", description: "Training for government job exams, skill development, and academic support." },
  { icon: Home, title: "Accommodation", description: "Safe hostel facilities with proper infrastructure and daily living support." },
  { icon: Stethoscope, title: "Healthcare", description: "Medical support, health camps, and emergency care services." },
  { icon: Activity, title: "Skill Development", description: "Sports, arts, cultural programs, and co-curricular activities." },
  { icon: UtensilsCrossed, title: "Nutrition", description: "Free meals and nutritious food support for all residents." },
  { icon: HeartHandshake, title: "Mentorship", description: "Career guidance and emotional support from trained volunteers." }
];

export default function SponsorPage() {
  return (
    <Container className="py-16 space-y-12">
      <SectionHeading eyebrow="Support Our Mission" title="Ways to help visually impaired students achieve their dreams" description="Sponsorship system is currently being set up. Learn about the areas where your support can make the greatest impact." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {supportAreas.map((item) => (
          <Card key={item.title} className="space-y-3">
            <item.icon className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="text-sm leading-7 text-muted-foreground">{item.description}</p>
          </Card>
        ))}
      </div>
      <Card className="space-y-6 bg-muted p-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4">How to Contribute</h2>
          <p className="text-muted-foreground mb-6">
            While our sponsorship system is being finalized, you can support our students in the following ways:
          </p>
          <ul className="space-y-3 text-muted-foreground ml-4 list-disc">
            <li>Volunteer as a teacher or mentor</li>
            <li>Provide government job coaching</li>
            <li>Contribute professional skills</li>
            <li>Participate in fundraising events</li>
            <li>Contact us to discuss custom sponsorship arrangements</li>
          </ul>
        </div>
      </Card>
      <div className="flex gap-4 justify-center flex-wrap">
        <Button asChild size="lg"><Link href="/volunteer">Become a Volunteer</Link></Button>
        <Button asChild size="lg" variant="outline"><Link href="/contact">Contact Us</Link></Button>
      </div>
    </Container>
  );
}
