import { Card, Button, Input, Label } from "@/components/ui";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <Card className="space-y-4">
        <h2 className="text-2xl font-semibold">Site settings</h2>
        <p className="text-sm text-muted-foreground">Update brand details, contact endpoints, WhatsApp invite links, and default language behavior from one place.</p>
        <div className="grid gap-4 md:grid-cols-2">
          <div><Label htmlFor="site-name">Site name</Label><Input id="site-name" defaultValue="Manodhairya Samsthanam" /></div>
          <div><Label htmlFor="default-language">Default language</Label><Input id="default-language" defaultValue="English" /></div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div><Label htmlFor="whatsapp-invite">WhatsApp invite</Label><Input id="whatsapp-invite" defaultValue={process.env.NEXT_PUBLIC_WHATSAPP_INVITE || ""} /></div>
          <div><Label htmlFor="map-embed-url">Map embed URL</Label><Input id="map-embed-url" defaultValue={process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || ""} /></div>
        </div>
        <Button type="button">Save settings</Button>
      </Card>
      <Card className="space-y-3">
        <h3 className="text-xl font-semibold">Notifications, security, and exports</h3>
        <p className="text-sm text-muted-foreground">Configure email notifications, audit logs, content moderation, and data export tools here.</p>
      </Card>
      <Card className="space-y-3">
        <h3 className="text-xl font-semibold">Operational safety</h3>
        <p className="text-sm leading-7 text-muted-foreground">Keep admin-only changes behind role checks, audit all publish actions, and store secrets exclusively in the server environment.</p>
      </Card>
    </div>
  );
}

