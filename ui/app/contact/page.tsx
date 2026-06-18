import { MapPin, Phone, Mail, Clock3, MessageCircle, Globe } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { Card, Container, SectionHeading } from "@/components/ui";
import { ContactForm } from "@/components/forms";
import { socialLinks } from "@/lib/data";

export const metadata = createMetadata({ title: "Contact", path: "/contact" });

export default function ContactPage() {
  return (
    <Container className="py-16 space-y-10">
      <SectionHeading
        eyebrow="Contact"
        title="Reach out for admissions, volunteering, partnerships, and support"
        description="Connect with the NGO team through an accessible form, clear contact details, office hours, and map directions."
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
        <ContactForm />
        <div className="space-y-6">
          <Card className="space-y-4">
            <h2 className="text-2xl font-semibold">NGO details</h2>
            <div className="space-y-3 text-sm leading-7 text-muted-foreground">
              <p className="flex gap-2"><MapPin className="mt-1 h-4 w-4 text-primary" /> Hyderabad, Telangana, India</p>
              <p className="flex gap-2"><Phone className="mt-1 h-4 w-4 text-primary" /> +91 90000 00000</p>
              <p className="flex gap-2"><Mail className="mt-1 h-4 w-4 text-primary" /> hello@example.org</p>
              <p className="flex gap-2"><Clock3 className="mt-1 h-4 w-4 text-primary" /> Mon-Sat, 9:00 AM to 6:00 PM</p>
            </div>
          </Card>

          <Card className="space-y-4">
            <h2 className="text-2xl font-semibold">How we help</h2>
            <ul className="space-y-2 text-sm leading-7 text-muted-foreground">
              <li>• Admissions and student support enquiries</li>
              <li>• Volunteer onboarding and availability matching</li>
              <li>• Corporate partnerships and sponsorship opportunities</li>
              <li>• Healthcare, accommodation, and event coordination</li>
            </ul>
          </Card>

          <Card className="space-y-4">
            <h2 className="text-2xl font-semibold">Social channels</h2>
            <div className="space-y-3 text-sm text-muted-foreground">
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-2xl border border-border px-4 py-3 transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <MessageCircle className="h-4 w-4 text-primary" />
                  {link.label}
                </a>
              ))}
            </div>
          </Card>

          <Card className="space-y-4">
            <h2 className="text-2xl font-semibold">Map and directions</h2>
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
            <a href={process.env.NEXT_PUBLIC_SITE_URL || "/"} className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline">
              <Globe className="h-4 w-4" /> View the main website
            </a>
          </Card>
        </div>
      </div>
    </Container>
  );
}

