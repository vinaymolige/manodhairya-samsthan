import { Card, Button, Input, Textarea, Label } from "@/components/ui";

export default function AdminNotificationsPage() {
  return (
    <div className="space-y-6">
      <Card className="space-y-4">
        <h2 className="text-2xl font-semibold">Notifications</h2>
        <p className="text-sm text-muted-foreground">Send updates to volunteers, donors, sponsors, and internal teams with accessible, concise notifications.</p>
        <div className="grid gap-4 md:grid-cols-2">
          <div><Label>Title</Label><Input defaultValue="Program update" /></div>
          <div><Label>Audience</Label><Input defaultValue="Volunteers, donors, and sponsors" /></div>
        </div>
        <div><Label>Message</Label><Textarea defaultValue="Thank you for supporting our recent camp and student programs." /></div>
        <Button type="button">Send notification</Button>
      </Card>
    </div>
  );
}

