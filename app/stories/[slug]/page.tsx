import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo";
import { stories } from "@/lib/data";
import { Card, Container, SectionHeading } from "@/components/ui";

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

type StoryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: StoryPageProps) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  return createMetadata({ title: story?.title || "Story", path: `/stories/${slug}` });
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  if (!story) return notFound();

  return (
    <Container className="py-16">
      <Card className="space-y-6 max-w-4xl">
        <SectionHeading eyebrow="Student story" title={story.title} description={story.summary} />
        <div className="rounded-3xl bg-muted p-6 text-sm leading-7 text-muted-foreground">
          Full story content can include before-and-after details, audio narration, donor quotes, and accessible media descriptions.
        </div>
        <p className="text-sm text-muted-foreground">Published by {story.author} on {story.publishedAt}</p>
      </Card>
    </Container>
  );
}

