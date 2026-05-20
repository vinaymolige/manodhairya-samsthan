import { Card, Badge, Button } from "@/components/ui";

const users = [
  { name: "Priya", role: "admin" },
  { name: "Suresh", role: "super_admin" },
  { name: "Meena", role: "volunteer" }
];

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <Card className="space-y-3">
        <h2 className="text-2xl font-semibold">Users and roles</h2>
        <p className="text-sm text-muted-foreground">Manage admin roles, staff access, and account status.</p>
      </Card>
      <div className="grid gap-4">
        {users.map((user) => (
          <Card key={user.name} className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold">{user.name}</h3>
              <p className="text-sm text-muted-foreground">Role assignment</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge>{user.role}</Badge>
              <Button type="button" variant="outline" size="sm">Edit</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

