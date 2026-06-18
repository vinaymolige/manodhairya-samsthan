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
        <div className="flex gap-2">
          <Button type="button" variant="outline">Review pending</Button>
          <Button type="button">Export CSV</Button>
        </div>
      </Card>
      <Card className="space-y-3">
        <h3 className="text-xl font-semibold">Volunteer workflow</h3>
        <ol className="grid gap-2 text-sm leading-7 text-muted-foreground md:grid-cols-2">
          <li>1. Receive registration form</li>
          <li>2. Verify category, skills, and availability</li>
          <li>3. Approve, assign shifts, and send WhatsApp invite</li>
          <li>4. Track hours and generate participation certificates</li>
        </ol>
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

