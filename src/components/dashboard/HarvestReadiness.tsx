import { useFarmStore } from "@/store/farmStore";
import { cn } from "@/lib/utils";

const stageOrder = ["seedling", "vegetative", "flowering", "fruiting", "harvest-ready"] as const;

export default function HarvestReadiness() {
  const { crops } = useFarmStore();

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-4 text-sm font-semibold text-card-foreground">Harvest Readiness</h3>
      <div className="space-y-3">
        {crops.map((crop) => (
          <div key={crop.id}>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-sm font-medium text-card-foreground">{crop.name}</span>
              <span className="text-xs text-muted-foreground">{crop.progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-muted">
              <div
                className={cn(
                  "h-full rounded-full transition-all",
                  crop.progress >= 90 ? "bg-success" : crop.progress >= 60 ? "bg-primary" : "bg-chart-2"
                )}
                style={{ width: `${crop.progress}%` }}
              />
            </div>
            <div className="mt-1 flex justify-between">
              <span className="text-[10px] capitalize text-muted-foreground">
                {crop.growthStage.replace("-", " ")}
              </span>
              <span className="text-[10px] text-muted-foreground">{crop.fieldName}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
