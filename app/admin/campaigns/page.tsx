import { Card, Button, Badge } from "@/components/ui";

const campaigns = [
  { title: "Sponsor a Student", progress: 70 },
  { title: "Health Support Fund", progress: 64 },
  { title: "Braille & Tech", progress: 60 }
];

export default function AdminCampaignsPage() {
  return (
    <div className="space-y-6">
      <Card className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Manage campaigns</h2>
          <p className="text-sm text-muted-foreground">Edit fundraising goals, descriptions, and progress visuals.</p>
        </div>
        <Button type="button">New campaign</Button>
      </Card>
      <div className="grid gap-4 lg:grid-cols-3">
        {campaigns.map((campaign) => (
          <Card key={campaign.title} className="space-y-4">
            <Badge>{campaign.progress}%</Badge>
            <h3 className="text-xl font-semibold">{campaign.title}</h3>
            <div className="h-3 rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${campaign.progress}%` }} /></div>
            <Button type="button" variant="outline" size="sm">Edit campaign</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

