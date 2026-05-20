import { Card, Badge, Button } from "@/components/ui";

const volunteers = [
  { name: "Asha", category: "Teaching", status: "Pending", hours: 0 },
  { name: "Naveen", category: "Event volunteer", status: "Approved", hours: 18 },
  { name: "Divya", category: "Reading assistance", status: "Approved", hours: 24 }
];

export default function AdminVolunteersPage() {
  return (
    <div className="space-y-6">
      <Card className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Manage volunteers</h2>
          <p className="text-sm text-muted-foreground">Approve applications, track hours, issue certificates, and manage badges.</p>
        </div>
        <Button type="button">Export CSV</Button>
      </Card>
      <div className="grid gap-4">
        {volunteers.map((volunteer) => (
          <Card key={volunteer.name} className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-lg font-semibold">{volunteer.name}</h3>
              <p className="text-sm text-muted-foreground">{volunteer.category}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <Badge>{volunteer.status}</Badge>
              <span>{volunteer.hours} hours</span>
              <Button type="button" variant="outline" size="sm">View profile</Button>
              <Button type="button" size="sm">Generate certificate</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

