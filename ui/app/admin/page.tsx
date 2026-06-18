import { BarChart3, DollarSign, Users, CalendarDays, BadgeCheck, FileText } from "lucide-react";
import { Card, Badge } from "@/components/ui";

const stats = [
  { label: "Total donations", value: "₹24.7L", icon: DollarSign, note: "This month: +12%" },
  { label: "Monthly recurring revenue", value: "₹1.84L", icon: BarChart3, note: "Growth: +8%" },
  { label: "Volunteer count", value: "180", icon: Users, note: "42 pending approval" },
  { label: "Event participation", value: "1,240", icon: CalendarDays, note: "Across 26 events" }
];

const tasks = [
  "Approve volunteer applications",
  "Send donor receipts and certificates",
  "Update campaigns and event galleries",
  "Export monthly reports"
];

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <Card className="space-y-3 border-primary/20 bg-primary/5">
        <h2 className="text-2xl font-semibold">Operations overview</h2>
        <p className="text-sm leading-7 text-muted-foreground">Monitor donations, volunteers, events, reports, and content management from one accessible dashboard. All modules are structured for Spring Boot API integration and role-based protection.</p>
      </Card>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <Card key={item.label} className="space-y-3">
            <div className="flex items-center justify-between">
              <item.icon className="h-5 w-5 text-primary" />
              <Badge className="bg-primary/10 text-primary">Live</Badge>
            </div>
            <p className="text-3xl font-semibold">{item.value}</p>
            <p className="text-sm text-muted-foreground">{item.label}</p>
            <p className="text-xs text-muted-foreground">{item.note}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <Card className="space-y-4">
          <h2 className="text-2xl font-semibold">Dashboard priorities</h2>
          <div className="space-y-3">
            {tasks.map((task) => (
              <div key={task} className="flex items-center gap-3 rounded-2xl border border-border p-3">
                <BadgeCheck className="h-5 w-5 text-primary" />
                <span className="text-sm">{task}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="space-y-4">
          <h2 className="text-2xl font-semibold">Management modules</h2>
          <ul className="space-y-3 text-sm leading-7 text-muted-foreground">
            <li>• Volunteer approval workflow and hour tracking.</li>
            <li>• Recurring donation, payment, and receipt management.</li>
            <li>• Campaign editing, featured event controls, and content management.</li>
            <li>• Notification sending, certificate generation, and export tools.</li>
            <li>• Role-based access for admins and super admins.</li>
          </ul>
          <FileText className="h-5 w-5 text-primary" />
        </Card>
      </div>
    </div>
  );
}

