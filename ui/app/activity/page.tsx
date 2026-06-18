import { createMetadata } from "@/lib/seo";
import { Container, SectionHeading } from "@/components/ui";
import { ActivityFeed } from "@/components/activity-feed";

export const metadata = createMetadata({ title: "Activity Feed", path: "/activity" });

export default function ActivityPage() {
  return (
    <Container className="py-16 space-y-10">
      <SectionHeading eyebrow="Daily updates" title="A social-style activity feed for daily NGO updates" description="Share reports, images, videos, and milestone announcements with optional likes, comments, and shares." />
      <ActivityFeed />
    </Container>
  );
}

