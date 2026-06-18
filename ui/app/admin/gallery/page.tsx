import { Card, Button, Badge } from "@/components/ui";

const albums = ["Campus life", "Volunteer day", "Health camp"];

export default function AdminGalleryPage() {
  return (
    <div className="space-y-6">
      <Card className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Manage gallery</h2>
          <p className="text-sm text-muted-foreground">Upload photos and videos, add descriptions, and organize albums.</p>
        </div>
        <Button type="button">Upload media</Button>
      </Card>
      <Card className="space-y-3">
        <h3 className="text-xl font-semibold">Media guidelines</h3>
        <p className="text-sm leading-7 text-muted-foreground">Use descriptive filenames, meaningful alt text, transcript links for videos, and assign each asset to an album for easy search and reuse.</p>
      </Card>
      <div className="grid gap-4 md:grid-cols-3">
        {albums.map((album) => (
          <Card key={album} className="space-y-3">
            <Badge>Album</Badge>
            <h3 className="text-xl font-semibold">{album}</h3>
            <div className="aspect-[4/3] rounded-2xl bg-muted" />
            <Button type="button" variant="outline" size="sm">Edit album</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

