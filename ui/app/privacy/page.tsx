import { createMetadata } from "@/lib/seo";
import { Container, Card, SectionHeading } from "@/components/ui";

export const metadata = createMetadata({ title: "Privacy Policy", path: "/privacy" });

export default function PrivacyPage() {
  return (
    <Container className="py-16 max-w-4xl space-y-8">
      <SectionHeading eyebrow="Legal" title="Privacy Policy" description="How we collect, store, and protect data for donors, volunteers, students, and staff." />
      <Card className="space-y-4 prose-safe">
        <p>We collect only the information needed to support admissions, volunteering, donations, and community programs.</p>
        <p>Data is processed securely using Supabase and other approved service providers. We do not sell personal data.</p>
        <p>Users may request access, correction, or deletion of personal information where applicable by contacting the NGO.</p>
      </Card>
    </Container>
  );
}

