import { MapPin, Phone, Mail } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { Card, Container, SectionHeading } from "@/components/ui";
import { ContactForm } from "@/components/forms";

export const metadata = createMetadata({ title: "Contact", path: "/contact" });

export default function ContactPage() {
  return (
    <Container className="py-16 space-y-10">
      <SectionHeading eyebrow="Contact" title="Reach out for admissions, volunteering, partnerships, and support" description="An accessible contact page with form validation, map embed, and social links." />
      <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
        <ContactForm />
        <Card className="space-y-4">
          <h2 className="text-2xl font-semibold">NGO details</h2>
          <div className="space-y-3 text-sm leading-7 text-muted-foreground">
            <p className="flex gap-2"><MapPin className="mt-1 h-4 w-4 text-primary" /> Hyderabad, Telangana, India</p>
            <p className="flex gap-2"><Phone className="mt-1 h-4 w-4 text-primary" /> +91 90000 00000</p>
            <p className="flex gap-2"><Mail className="mt-1 h-4 w-4 text-primary" /> hello@example.org</p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border">
            <iframe
              title="Google Maps location"
              src={process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || "https://www.google.com/maps"}
              width="100%"
              height="280"
              loading="lazy"
              className="block"
            />
          </div>
        </Card>
      </div>
    </Container>
  );
}

