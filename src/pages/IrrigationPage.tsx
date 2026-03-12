import { mockIrrigationZones } from "@/services/mockData";
import { cn } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Droplets } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";

const statusColors: Record<string, string> = {
  active: "bg-success/20 text-success",
  inactive: "bg-muted text-muted-foreground",
  scheduled: "bg-chart-3/20 text-chart-3",
};

export default function IrrigationPage() {
  const zones = mockIrrigationZones;
  const totalWater = zones.reduce((s, z) => s + z.waterUsage, 0);
  const activeZones = zones.filter((z) => z.status === "active").length;
  const waterData = zones.filter((z) => z.waterUsage > 0).map((z) => ({ name: z.name.split(" - ")[0], usage: z.waterUsage }));

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Irrigation Management</h1>
        <p className="text-sm text-muted-foreground">{zones.length} irrigation zones configured</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Active Zones" value={activeZones} icon={<Droplets className="h-5 w-5" />} />
        <StatCard title="Total Water Usage" value={`${totalWater.toLocaleString()} gal`} subtitle="Today" icon={<Droplets className="h-5 w-5" />} />
        <StatCard title="Next Scheduled" value="7:00 PM" subtitle="Zone C - Central Garden" icon={<Droplets className="h-5 w-5" />} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-4">
          <h3 className="mb-4 text-sm font-semibold text-card-foreground">Water Consumption by Zone</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={waterData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip contentStyle={{ backgroundColor: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--popover-foreground))" }} />
              <Bar dataKey="usage" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <h3 className="mb-4 text-sm font-semibold text-card-foreground">Zone Status</h3>
          <div className="space-y-3">
            {zones.map((z) => (
              <div key={z.id} className="flex items-center justify-between rounded-md border border-border p-3">
                <div>
                  <p className="text-sm font-medium text-card-foreground">{z.name}</p>
                  <p className="text-xs text-muted-foreground">{z.fieldName} · {z.method}</p>
                </div>
                <div className="text-right">
                  <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", statusColors[z.status])}>
                    {z.status}
                  </span>
                  {z.waterUsage > 0 && (
                    <p className="mt-1 text-xs text-muted-foreground">{z.waterUsage} gal</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
