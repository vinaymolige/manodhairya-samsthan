import { Images, Video } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { Card, Container, SectionHeading, Badge } from "@/components/ui";

export const metadata = createMetadata({ title: "Gallery", path: "/gallery" });

const albums = [
  { title: "Campus life", media: 12, type: "Photos" },
  { title: "Events and celebrations", media: 20, type: "Photos & videos" },
  { title: "Volunteer moments", media: 9, type: "Photos" },
  { title: "Health camps", media: 8, type: "Photos & videos" }
];

export default function GalleryPage() {
  return (
    <Container className="py-16 space-y-10">
      <SectionHeading eyebrow="Gallery" title="Albums, photos, videos, and accessible descriptions" description="The media library is optimized for lazy loading, descriptive alt text, and responsive masonry layouts." />
      <div className="columns-1 gap-4 md:columns-2 xl:columns-3">
        {albums.map((album, index) => (
          <Card key={album.title} className="mb-4 break-inside-avoid space-y-4">
            <div className="flex items-center justify-between gap-3">
              <Badge>{album.type}</Badge>
              {index % 2 === 0 ? <Images className="h-5 w-5 text-primary" /> : <Video className="h-5 w-5 text-primary" />}
            </div>
            <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-primary/20 via-muted to-secondary/40" aria-label={`${album.title} cover image placeholder`} />
            <h2 className="text-xl font-semibold">{album.title}</h2>
            <p className="text-sm text-muted-foreground">{album.media} items in this album</p>
          </Card>
        ))}
      </div>
    </Container>
  );
}

