import { createMetadata } from "@/lib/seo";
import { Container, Card, SectionHeading } from "@/components/ui";

export const metadata = createMetadata({ title: "Terms of Use", path: "/terms" });

export default function TermsPage() {
  return (
    <Container className="py-16 max-w-4xl space-y-8">
      <SectionHeading eyebrow="Legal" title="Terms of Use" description="The terms that govern use of this website and its public donation, volunteer, and contact flows." />
      <Card className="space-y-4 prose-safe">
        <p>By using this website, you agree to use the platform responsibly and provide accurate information in forms.</p>
        <p>Donation confirmations, volunteer approvals, and event registrations are subject to verification and organizational policy.</p>
        <p>We may update these terms as the platform grows and compliance needs evolve.</p>
      </Card>
    </Container>
  );
}

