import { useState, useEffect, useMemo } from "react";
import { useFarmStore } from "@/store/farmStore";
import { cn } from "@/lib/utils";
import { Thermometer, Droplets, CloudSun, Sprout } from "lucide-react";
import CustomSelect from "@/components/ui/CustomSelect";

type SimulationMode = "moisture" | "growth" | "weather-impact";

const GROWTH_STAGES = ["planted", "sprouting", "vegetative", "flowering", "harvest-ready"] as const;

const GROWTH_COLORS: Record<string, string> = {
  planted: "bg-chart-2/60",
  sprouting: "bg-chart-2/80",
  vegetative: "bg-primary/60",
  flowering: "bg-primary/80",
  "harvest-ready": "bg-success",
};

const weatherScenarios = [
  { value: "optimal", label: "Optimal Conditions" },
  { value: "drought", label: "Drought Stress" },
  { value: "flood", label: "Excessive Rainfall" },
  { value: "frost", label: "Frost Warning" },
];

function generateMoisture(seed: number): number {
  return 20 + Math.abs(Math.sin(seed * 2.5)) * 70;
}

export default function DigitalTwinPage() {
  const { fields, crops } = useFarmStore();
  const [mode, setMode] = useState<SimulationMode>("moisture");
  const [weatherScenario, setWeatherScenario] = useState("optimal");
  const [tick, setTick] = useState(0);

  // Simulate live sensor updates
  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 3000);
    return () => clearInterval(interval);
  }, []);

  const moistureData = useMemo(
    () =>
      fields.map((f, i) => ({
        ...f,
        moisture: generateMoisture(i + tick * 0.1),
      })),
    [fields, tick]
  );

  const cropGrowthData = useMemo(
    () =>
      crops.map((c) => {
        const stageIndex = GROWTH_STAGES.indexOf(
          c.growthStage === "seedling"
            ? "sprouting"
            : c.growthStage === "fruiting"
            ? "flowering"
            : (c.growthStage as any)
        );
        return { ...c, stageIndex: Math.max(stageIndex, 0) };
      }),
    [crops]
  );

  const weatherImpact = useMemo(() => {
    const impacts: Record<string, { stress: number; label: string; color: string }> = {
      optimal: { stress: 0, label: "No Stress", color: "text-success" },
      drought: { stress: 75, label: "High Water Stress", color: "text-destructive" },
      flood: { stress: 60, label: "Root Rot Risk", color: "text-warning" },
      frost: { stress: 85, label: "Frost Damage Risk", color: "text-destructive" },
    };
    return impacts[weatherScenario] || impacts.optimal;
  }, [weatherScenario]);

  const modeOptions = [
    { value: "moisture", label: "Soil Moisture" },
    { value: "growth", label: "Crop Growth" },
    { value: "weather-impact", label: "Weather Impact" },
  ];

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Farm Digital Twin</h1>
          <p className="text-sm text-muted-foreground">Virtual farm simulation with live sensor data</p>
        </div>
        <div className="flex gap-3">
          <CustomSelect
            options={modeOptions}
            value={mode}
            onChange={(v) => setMode(v as SimulationMode)}
            className="w-44"
          />
          {mode === "weather-impact" && (
            <CustomSelect
              options={weatherScenarios}
              value={weatherScenario}
              onChange={setWeatherScenario}
              className="w-48"
            />
          )}
        </div>
      </div>

      {/* Simulation Grid */}
      {mode === "moisture" && (
        <>
          <div className="rounded-lg border border-border bg-card p-4">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-card-foreground">
              <Droplets className="h-4 w-4 text-chart-3" /> Soil Moisture Heatmap
            </h3>
            <p className="mb-4 text-xs text-muted-foreground">
              Simulated sensor readings update every 3 seconds
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {moistureData.map((f) => {
                const intensity = f.moisture / 100;
                const hue = 200; // blue hue
                return (
                  <div
                    key={f.id}
                    className="relative overflow-hidden rounded-lg border border-border p-4 transition-all"
                    style={{
                      backgroundColor: `hsla(${hue}, 60%, ${30 + (1 - intensity) * 40}%, ${0.3 + intensity * 0.5})`,
                    }}
                  >
                    <div className="relative z-10">
                      <h4 className="text-sm font-semibold text-card-foreground">{f.name}</h4>
                      <p className="text-xs text-muted-foreground">{f.cropType}</p>
                      <div className="mt-3 flex items-end gap-1">
                        <span className="text-2xl font-bold text-card-foreground">
                          {Math.round(f.moisture)}%
                        </span>
                        <span className="mb-1 text-xs text-muted-foreground">moisture</span>
                      </div>
                      <div className="mt-2 h-2 rounded-full bg-muted/50">
                        <div
                          className="h-full rounded-full bg-chart-3 transition-all duration-1000"
                          style={{ width: `${f.moisture}%` }}
                        />
                      </div>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {f.moisture > 70 ? "Well irrigated" : f.moisture > 40 ? "Adequate" : "Needs irrigation"}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {/* Moisture legend */}
          <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-3">
            <span className="text-xs font-medium text-card-foreground">Moisture Level:</span>
            <div className="flex items-center gap-2">
              <div className="h-3 w-6 rounded-sm" style={{ backgroundColor: "hsla(200,60%,60%,0.3)" }} />
              <span className="text-[10px] text-muted-foreground">Low</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-6 rounded-sm" style={{ backgroundColor: "hsla(200,60%,40%,0.6)" }} />
              <span className="text-[10px] text-muted-foreground">Medium</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-6 rounded-sm" style={{ backgroundColor: "hsla(200,60%,30%,0.8)" }} />
              <span className="text-[10px] text-muted-foreground">High</span>
            </div>
          </div>
        </>
      )}

      {mode === "growth" && (
        <div className="rounded-lg border border-border bg-card p-4">
          <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-card-foreground">
            <Sprout className="h-4 w-4 text-primary" /> Crop Growth Stages
          </h3>
          <div className="space-y-4">
            {cropGrowthData.map((c) => (
              <div key={c.id} className="rounded-lg border border-border p-4">
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-card-foreground">{c.name}</h4>
                    <p className="text-xs text-muted-foreground">{c.fieldName}</p>
                  </div>
                  <span className="text-sm font-bold text-primary">{c.progress}%</span>
                </div>
                {/* Stage visualization */}
                <div className="flex gap-1">
                  {GROWTH_STAGES.map((stage, si) => (
                    <div key={stage} className="flex-1">
                      <div
                        className={cn(
                          "h-6 rounded-sm transition-all",
                          si <= c.stageIndex ? GROWTH_COLORS[stage] : "bg-muted"
                        )}
                      />
                      <p className="mt-1 text-center text-[9px] text-muted-foreground capitalize">
                        {stage.replace("-", " ")}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
                  <span>Planted: {c.plantedDate}</span>
                  <span>Harvest: {c.expectedHarvest}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === "weather-impact" && (
        <div className="space-y-4">
          {/* Impact overview */}
          <div className="rounded-lg border border-border bg-card p-4">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-card-foreground">
              <CloudSun className="h-4 w-4 text-chart-2" /> Weather Impact Simulation
            </h3>
            <div className="mb-4 flex items-center gap-4 rounded-md border border-border p-3">
              <Thermometer className="h-8 w-8 text-muted-foreground" />
              <div>
                <p className={cn("text-lg font-bold", weatherImpact.color)}>
                  {weatherImpact.label}
                </p>
                <p className="text-xs text-muted-foreground">
                  Stress Level: {weatherImpact.stress}%
                </p>
              </div>
              <div className="ml-auto h-3 w-32 rounded-full bg-muted">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    weatherImpact.stress > 60 ? "bg-destructive" : weatherImpact.stress > 30 ? "bg-warning" : "bg-success"
                  )}
                  style={{ width: `${weatherImpact.stress}%` }}
                />
              </div>
            </div>

            {/* Field impact cards */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {fields.map((f, i) => {
                const fieldStress = Math.min(
                  100,
                  weatherImpact.stress + (Math.sin(i * 1.5) * 15)
                );
                const yieldImpact =
                  weatherScenario === "optimal"
                    ? "+5%"
                    : weatherScenario === "drought"
                    ? `-${Math.round(fieldStress * 0.4)}%`
                    : weatherScenario === "flood"
                    ? `-${Math.round(fieldStress * 0.3)}%`
                    : `-${Math.round(fieldStress * 0.5)}%`;

                return (
                  <div key={f.id} className="rounded-lg border border-border p-3">
                    <h4 className="text-sm font-medium text-card-foreground">{f.name}</h4>
                    <p className="text-xs text-muted-foreground">{f.cropType}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Yield Impact</span>
                      <span
                        className={cn(
                          "text-sm font-bold",
                          yieldImpact.startsWith("+") ? "text-success" : "text-destructive"
                        )}
                      >
                        {yieldImpact}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-muted">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          fieldStress > 60 ? "bg-destructive" : fieldStress > 30 ? "bg-warning" : "bg-success"
                        )}
                        style={{ width: `${Math.max(5, fieldStress)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
