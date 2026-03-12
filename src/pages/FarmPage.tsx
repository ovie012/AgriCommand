import { useFarmStore } from "@/store/farmStore";
import { mockActivities } from "@/services/mockData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Tractor, MapPin, Calendar, Activity } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";

const activityByType = [
  { type: "Planting", count: 12 },
  { type: "Irrigation", count: 28 },
  { type: "Harvest", count: 8 },
  { type: "Maintenance", count: 15 },
  { type: "Livestock", count: 22 },
];

export default function FarmPage() {
  const { farm } = useFarmStore();

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Farm Management</h1>
        <p className="text-sm text-muted-foreground">Overview of {farm.name} operations</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Farm Name" value={farm.name} icon={<Tractor className="h-5 w-5" />} />
        <StatCard title="Location" value={farm.location} icon={<MapPin className="h-5 w-5" />} />
        <StatCard title="Size" value={`${farm.size} ${farm.sizeUnit}`} icon={<Calendar className="h-5 w-5" />} />
        <StatCard title="Health Score" value={`${farm.healthScore}/100`} icon={<Activity className="h-5 w-5" />} trend={{ value: 5, positive: true }} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Activity Chart */}
        <div className="rounded-lg border border-border bg-card p-4">
          <h3 className="mb-4 text-sm font-semibold text-card-foreground">Activity Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={activityByType}>
              <XAxis dataKey="type" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip contentStyle={{ backgroundColor: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--popover-foreground))" }} />
              <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Activity Log */}
        <div className="rounded-lg border border-border bg-card p-4">
          <h3 className="mb-4 text-sm font-semibold text-card-foreground">Activity Log</h3>
          <div className="space-y-3">
            {mockActivities.map((a) => (
              <div key={a.id} className="flex items-start gap-3 rounded-md border border-border p-3">
                <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <div>
                  <p className="text-sm text-card-foreground">{a.description}</p>
                  <p className="text-xs text-muted-foreground">{new Date(a.timestamp).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
