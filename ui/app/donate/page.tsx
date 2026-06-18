import { createMetadata } from "@/lib/seo";
import { Container, SectionHeading, Card, Button } from "@/components/ui";
import Link from "next/link";

export const metadata = createMetadata({ title: "Donate", path: "/donate" });

export default function DonatePage() {
  return (
    <Container className="py-16 space-y-12">
      <SectionHeading eyebrow="Donations" title="Donation system currently disabled" description="We appreciate your interest in supporting Manodhairya Samsthan. Please contact us directly to learn about how you can contribute." />
      <Card className="space-y-6 bg-muted p-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Get Involved</h2>
          <p className="text-muted-foreground mb-6">
            While our online donation system is currently being set up, you can still support our mission by:
          </p>
          <ul className="space-y-3 text-muted-foreground ml-4 list-disc">
            <li>Contacting us directly via email: Manodhairyasamsthan@gmail.com</li>
            <li>Volunteering your time and expertise</li>
            <li>Becoming a volunteer mentor or teacher</li>
            <li>Calling our founder: +91 6301973824 or +91 7730820237</li>
          </ul>
        </div>
      </Card>
      <div className="flex gap-4 justify-center">
        <Button asChild size="lg"><Link href="/volunteer">Become a Volunteer</Link></Button>
        <Button asChild size="lg" variant="outline"><Link href="/contact">Contact Us</Link></Button>
      </div>
    </Container>
  );
}

