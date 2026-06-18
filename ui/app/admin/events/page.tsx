import { Card, Badge, Button } from "@/components/ui";

const items = [
  { title: "Annual Sports Day", category: "Sports", featured: true },
  { title: "Braille Workshop", category: "Education", featured: false },
  { title: "Health Camp", category: "Healthcare", featured: false }
];

export default function AdminEventsPage() {
  return (
    <div className="space-y-6">
      <Card className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Manage events</h2>
          <p className="text-sm text-muted-foreground">Create, edit, delete, feature, and attach galleries to events.</p>
        </div>
        <Button type="button">Create event</Button>
      </Card>
      <Card className="space-y-3">
        <h3 className="text-xl font-semibold">Event publishing checklist</h3>
        <ul className="grid gap-2 text-sm leading-7 text-muted-foreground md:grid-cols-2">
          <li>• Add event description, agenda, and category</li>
          <li>• Mark featured events for homepage promotion</li>
          <li>• Attach photo/video albums after the event</li>
          <li>• Track volunteer signups and attendance</li>
        </ul>
      </Card>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <Card key={item.title} className="space-y-3">
            <Badge>{item.category}</Badge>
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.featured ? "Featured on homepage" : "Standard event"}</p>
            <Button type="button" variant="outline" size="sm">Edit</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

