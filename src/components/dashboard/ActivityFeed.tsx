import { Sprout, Droplets, AlertTriangle, DollarSign, Beef, Tractor } from "lucide-react";
import { mockActivities } from "@/services/mockData";

const typeConfig: Record<string, { icon: typeof Sprout; color: string }> = {
  planting: { icon: Sprout, color: "text-success" },
  harvest: { icon: Tractor, color: "text-chart-2" },
  irrigation: { icon: Droplets, color: "text-chart-3" },
  alert: { icon: AlertTriangle, color: "text-warning" },
  finance: { icon: DollarSign, color: "text-success" },
  livestock: { icon: Beef, color: "text-chart-4" },
};

function formatTime(ts: string) {
  const d = new Date(ts);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default function ActivityFeed() {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-4 text-sm font-semibold text-card-foreground">Recent Activity</h3>
      <div className="space-y-3">
        {mockActivities.map((a) => {
          const cfg = typeConfig[a.type] || typeConfig.alert;
          const Icon = cfg.icon;
          return (
            <div key={a.id} className="flex gap-3">
              <div className={`mt-0.5 shrink-0 ${cfg.color}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-card-foreground leading-tight">{a.description}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{formatTime(a.timestamp)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
