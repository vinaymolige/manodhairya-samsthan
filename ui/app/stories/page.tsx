import Link from "next/link";
import type { Route } from "next";
import { AudioLines, HeartHandshake } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { stories } from "@/lib/data";
import { Card, Container, SectionHeading, Button, Badge } from "@/components/ui";

export const metadata = createMetadata({ title: "Student Stories", path: "/stories" });

export default function StoriesPage() {
  return (
    <Container className="py-16 space-y-10">
      <SectionHeading eyebrow="Stories" title="Emotional storytelling pages that honor student journeys" description="Profiles, audio stories, testimonials, and before/after narratives can be managed from the dashboard and shared publicly." />
      <div className="grid gap-4 lg:grid-cols-2">
        {stories.map((story) => (
          <Card key={story.slug} className="space-y-4">
            <Badge>Student story</Badge>
            <h2 className="text-2xl font-semibold">{story.title}</h2>
            <p className="text-sm leading-7 text-muted-foreground">{story.summary}</p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground"><AudioLines className="h-4 w-4" /> Audio story available in admin-managed media.</div>
            <Button asChild variant="outline"><Link href={`/stories/${story.slug}` as Route}>Read full story</Link></Button>
          </Card>
        ))}
      </div>
      <Card className="space-y-3 bg-secondary/40">
        <HeartHandshake className="h-6 w-6 text-primary" />
        <h2 className="text-xl font-semibold">Why stories matter</h2>
        <p className="text-sm leading-7 text-muted-foreground">Stories connect donors to outcomes, help volunteers understand needs, and honor the dignity and individuality of each student.</p>
      </Card>
    </Container>
  );
}

