import { Map, Sprout, Beef, AlertTriangle } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import CropYieldChart from "@/components/dashboard/CropYieldChart";
import WeatherWidget from "@/components/dashboard/WeatherWidget";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import HarvestReadiness from "@/components/dashboard/HarvestReadiness";
import { useFarmStore } from "@/store/farmStore";
import { useNotificationStore } from "@/store/notificationStore";

export default function DashboardPage() {
  const { farm } = useFarmStore();
  const { notifications } = useNotificationStore();
  const alertCount = notifications.filter((n) => !n.read && n.type === "warning").length;

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{farm.name}</h1>
        <p className="text-sm text-muted-foreground">{farm.location} · {farm.size} {farm.sizeUnit}</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Fields"
          value={farm.totalFields}
          subtitle="6 active, 0 fallow"
          icon={<Map className="h-5 w-5" />}
          trend={{ value: 12, positive: true }}
        />
        <StatCard
          title="Active Crops"
          value={farm.activeCrops}
          subtitle="3 near harvest"
          icon={<Sprout className="h-5 w-5" />}
          trend={{ value: 8, positive: true }}
        />
        <StatCard
          title="Livestock"
          value={farm.livestockCount}
          subtitle="Cattle, Sheep, Pigs, Poultry"
          icon={<Beef className="h-5 w-5" />}
          trend={{ value: 3, positive: true }}
        />
        <StatCard
          title="Alerts"
          value={alertCount}
          subtitle="Requires attention"
          icon={<AlertTriangle className="h-5 w-5" />}
          className={alertCount > 0 ? "border-warning/30" : ""}
        />
      </div>

      {/* Farm Health Score */}
      <div className="rounded-lg border border-border bg-card p-4">
        <div className="flex items-center gap-4">
          <div className="relative flex h-20 w-20 items-center justify-center">
            <svg className="h-20 w-20 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="hsl(var(--muted))" strokeWidth="3" />
              <circle
                cx="18" cy="18" r="15.5" fill="none"
                stroke="hsl(var(--primary))" strokeWidth="3"
                strokeDasharray={`${farm.healthScore} ${100 - farm.healthScore}`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-lg font-bold text-card-foreground">{farm.healthScore}</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-card-foreground">Farm Health Score</p>
            <p className="text-xs text-muted-foreground">
              Overall farm operations are performing well. Monitor apple orchard for pest issues.
            </p>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 lg:grid-cols-2">
        <CropYieldChart />
        <WeatherWidget />
      </div>

      {/* Activity & Harvest */}
      <div className="grid gap-4 lg:grid-cols-2">
        <ActivityFeed />
        <HarvestReadiness />
      </div>
    </div>
  );
}
