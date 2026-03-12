import { useState, useEffect } from "react";
import { useFarmStore } from "@/store/farmStore";
import { useToastNotification } from "@/hooks/useToastNotification";
import { cn } from "@/lib/utils";
import { Plane, Eye, Leaf, MapPin, Clock } from "lucide-react";
import CustomSelect from "@/components/ui/CustomSelect";
import FormModal from "@/components/modals/FormModal";

type DroneView = "flights" | "aerial" | "ndvi";

interface DroneFlightPath {
  id: string;
  fieldName: string;
  status: "completed" | "in-progress" | "scheduled";
  coverage: number;
  duration: string;
  altitude: string;
  timestamp: string;
}

const initialFlights: DroneFlightPath[] = [
  { id: "df1", fieldName: "North Pasture", status: "completed", coverage: 100, duration: "18 min", altitude: "120m", timestamp: "2025-06-22T08:30:00" },
  { id: "df2", fieldName: "South Field", status: "completed", coverage: 100, duration: "15 min", altitude: "100m", timestamp: "2025-06-22T09:15:00" },
  { id: "df3", fieldName: "East Orchard", status: "in-progress", coverage: 64, duration: "12 min", altitude: "80m", timestamp: "2025-06-22T10:00:00" },
  { id: "df4", fieldName: "West Vineyard", status: "scheduled", coverage: 0, duration: "—", altitude: "90m", timestamp: "2025-06-22T11:30:00" },
  { id: "df5", fieldName: "Central Garden", status: "scheduled", coverage: 0, duration: "—", altitude: "60m", timestamp: "2025-06-22T14:00:00" },
  { id: "df6", fieldName: "River Bottom", status: "completed", coverage: 100, duration: "25 min", altitude: "150m", timestamp: "2025-06-21T16:00:00" },
];

const flightStatusColors: Record<string, string> = {
  completed: "bg-success/20 text-success",
  "in-progress": "bg-chart-3/20 text-chart-3",
  scheduled: "bg-muted text-muted-foreground",
};

const ndviData: Record<string, { value: number; label: string }> = {
  "North Pasture": { value: 0.78, label: "Healthy" },
  "South Field": { value: 0.65, label: "Moderate" },
  "East Orchard": { value: 0.42, label: "Stressed" },
  "West Vineyard": { value: 0.71, label: "Healthy" },
  "Central Garden": { value: 0.82, label: "Very Healthy" },
  "River Bottom": { value: 0.15, label: "Fallow" },
};

function getNDVIColor(value: number): string {
  if (value >= 0.7) return "hsl(var(--success))";
  if (value >= 0.5) return "hsl(var(--chart-2))";
  if (value >= 0.3) return "hsl(var(--warning))";
  return "hsl(var(--destructive))";
}

export default function DroneMonitoringPage() {
  const { fields } = useFarmStore();
  const { notify } = useToastNotification();
  const [flights, setFlights] = useState<DroneFlightPath[]>(initialFlights);
  const [view, setView] = useState<DroneView>("flights");
  const [animProgress, setAnimProgress] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    fieldName: "",
    altitude: "100",
    scheduledTime: "",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimProgress((p) => (p >= 100 ? 0 : p + 2));
    }, 200);
    return () => clearInterval(interval);
  }, []);

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (!form.fieldName) errors.fieldName = "Please select a field";
    if (!form.altitude || Number(form.altitude) < 10 || Number(form.altitude) > 500) {
      errors.altitude = "Altitude must be between 10m and 500m";
    }
    if (!form.scheduledTime) errors.scheduledTime = "Please select a date and time";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleScheduleFlight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newFlight: DroneFlightPath = {
      id: `df${Date.now()}`,
      fieldName: form.fieldName,
      status: "scheduled",
      coverage: 0,
      duration: "—",
      altitude: `${form.altitude}m`,
      timestamp: new Date(form.scheduledTime).toISOString(),
    };
    setFlights((prev) => [...prev, newFlight]);
    notify("Flight Scheduled", `Drone flight scheduled for ${form.fieldName}`, "success");
    setForm({ fieldName: "", altitude: "100", scheduledTime: "" });
    setFormErrors({});
    setShowModal(false);
  };

  const fieldOptions = fields.map((f) => ({ value: f.name, label: f.name }));

  const viewOptions = [
    { value: "flights", label: "Flight Paths" },
    { value: "aerial", label: "Aerial Imagery" },
    { value: "ndvi", label: "NDVI Index" },
  ];

  const completedCount = flights.filter((f) => f.status === "completed").length;
  const inProgressCount = flights.filter((f) => f.status === "in-progress").length;

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Drone Monitoring</h1>
          <p className="text-sm text-muted-foreground">Agricultural drone operations dashboard</p>
        </div>
        <div className="flex flex-col md:flex-row gap-3">
          <CustomSelect
            options={viewOptions}
            value={view}
            onChange={(v) => setView(v as DroneView)}
            className="w-40"
          />
          <button
            onClick={() => setShowModal(true)}
            className="w-fit min-w-40 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Schedule Flight
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="text-xs text-muted-foreground">Total Flights</p>
          <p className="text-xl font-bold text-card-foreground">{flights.length}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="text-xs text-muted-foreground">Completed</p>
          <p className="text-xl font-bold text-success">{completedCount}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="text-xs text-muted-foreground">In Progress</p>
          <p className="text-xl font-bold text-chart-3">{inProgressCount}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="text-xs text-muted-foreground">Fields Covered</p>
          <p className="text-xl font-bold text-card-foreground">{fields.length}</p>
        </div>
      </div>

      {view === "flights" && (
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-lg border border-border bg-card p-4">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-card-foreground">
              <Plane className="h-4 w-4 text-primary" /> Active Flight Paths
            </h3>
            <div className="relative h-48 rounded-md bg-muted/30">
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 200">
                <path d="M 50 100 Q 200 30 400 100 Q 600 170 750 80" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeDasharray="8 4" opacity="0.6" />
                <path d="M 100 150 Q 300 50 500 130 Q 650 180 700 60" fill="none" stroke="hsl(var(--chart-3))" strokeWidth="2" strokeDasharray="8 4" opacity="0.4" />
                <circle
                  cx={50 + (animProgress / 100) * 700}
                  cy={100 + Math.sin((animProgress / 100) * Math.PI * 2) * 40}
                  r="6"
                  fill="hsl(var(--primary))"
                >
                  <animate attributeName="opacity" values="1;0.5;1" dur="1s" repeatCount="indefinite" />
                </circle>
                {[100, 250, 400, 550, 680].map((x, i) => (
                  <g key={i}>
                    <rect x={x - 20} y={70 + (i % 2) * 40} width="40" height="30" rx="4" fill="hsl(var(--muted))" stroke="hsl(var(--border))" />
                    <text x={x} y={88 + (i % 2) * 40} textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="8">
                      F{i + 1}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Field</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Status</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Coverage</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Duration</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Altitude</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Time</th>
                </tr>
              </thead>
              <tbody>
                {flights.map((f) => (
                  <tr key={f.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                    <td className="px-4 py-2 text-card-foreground">{f.fieldName}</td>
                    <td className="px-4 py-2">
                      <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", flightStatusColors[f.status])}>
                        {f.status}
                      </span>
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${f.status === "in-progress" ? animProgress * 0.64 : f.coverage}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">{f.coverage}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-2 text-muted-foreground">{f.duration}</td>
                    <td className="px-4 py-2 text-muted-foreground">{f.altitude}</td>
                    <td className="px-4 py-2 text-muted-foreground">
                      {new Date(f.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {view === "aerial" && (
        <div className="rounded-lg border border-border bg-card p-4">
          <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-card-foreground">
            <Eye className="h-4 w-4 text-chart-3" /> Aerial Field Imagery
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {fields.map((f) => (
              <div key={f.id} className="group overflow-hidden rounded-lg border border-border">
                <div className="relative h-40 bg-gradient-to-br from-primary/20 via-success/10 to-chart-2/20">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="mx-auto h-6 w-6 text-primary opacity-60" />
                      <p className="mt-1 text-xs font-medium text-card-foreground">{f.name}</p>
                      <p className="text-[10px] text-muted-foreground">{f.size} {f.sizeUnit}</p>
                    </div>
                  </div>
                  <div className="absolute inset-2 grid grid-cols-4 grid-rows-3 gap-0.5 opacity-30">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div
                        key={i}
                        className="rounded-sm"
                        style={{
                          backgroundColor: `hsla(142, 55%, ${35 + Math.random() * 25}%, ${0.4 + Math.random() * 0.4})`,
                        }}
                      />
                    ))}
                  </div>
                </div>
                <div className="p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-card-foreground">{f.cropType}</span>
                    <span className="text-[10px] text-muted-foreground">
                      <Clock className="mr-1 inline h-3 w-3" />
                      Latest scan
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {view === "ndvi" && (
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-card-foreground">
              <Leaf className="h-4 w-4 text-primary" /> NDVI Vegetation Health Index
            </h3>
            <p className="mb-4 text-xs text-muted-foreground">
              Normalized Difference Vegetation Index — measures plant health from drone multispectral imagery
            </p>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {fields.map((f) => {
                const ndvi = ndviData[f.name] || { value: 0.5, label: "Unknown" };
                const color = getNDVIColor(ndvi.value);
                return (
                  <div key={f.id} className="rounded-lg border border-border p-4">
                    <h4 className="text-sm font-semibold text-card-foreground">{f.name}</h4>
                    <p className="text-xs text-muted-foreground">{f.cropType}</p>

                    <div className="mt-3">
                      <div className="flex items-end justify-between">
                        <span className="text-2xl font-bold" style={{ color }}>
                          {ndvi.value.toFixed(2)}
                        </span>
                        <span className="text-xs font-medium" style={{ color }}>
                          {ndvi.label}
                        </span>
                      </div>
                      <div className="mt-2 h-3 rounded-full bg-gradient-to-r from-destructive via-warning to-success">
                        <div className="relative h-full">
                          <div
                            className="absolute top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-card-foreground shadow-sm"
                            style={{ left: `${ndvi.value * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="mt-1 flex justify-between text-[9px] text-muted-foreground">
                        <span>Poor (0.0)</span>
                        <span>Moderate (0.5)</span>
                        <span>Excellent (1.0)</span>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-6 grid-rows-4 gap-0.5">
                      {Array.from({ length: 24 }).map((_, i) => {
                        const cellValue = Math.max(0, Math.min(1, ndvi.value + (Math.random() - 0.5) * 0.3));
                        return (
                          <div
                            key={i}
                            className="h-3 rounded-sm"
                            style={{ backgroundColor: getNDVIColor(cellValue) }}
                            title={`NDVI: ${cellValue.toFixed(2)}`}
                          />
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-card p-3">
            <span className="text-xs font-medium text-card-foreground">NDVI Scale:</span>
            <div className="flex items-center gap-2">
              <div className="h-3 w-6 rounded-sm bg-destructive" />
              <span className="text-[10px] text-muted-foreground">Poor (&lt;0.3)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-6 rounded-sm bg-warning" />
              <span className="text-[10px] text-muted-foreground">Moderate (0.3-0.5)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-6 rounded-sm bg-chart-2" />
              <span className="text-[10px] text-muted-foreground">Good (0.5-0.7)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-6 rounded-sm bg-success" />
              <span className="text-[10px] text-muted-foreground">Excellent (&gt;0.7)</span>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Flight Modal */}
      <FormModal open={showModal} onClose={() => { setShowModal(false); setFormErrors({}); }} title="Schedule Drone Flight">
        <form onSubmit={handleScheduleFlight} className="space-y-4" noValidate>
          <div>
            <CustomSelect
              label="Target Field"
              options={fieldOptions}
              value={form.fieldName}
              onChange={(v) => { setForm({ ...form, fieldName: v }); setFormErrors((e) => ({ ...e, fieldName: "" })); }}
              placeholder="Select a field"
            />
            {formErrors.fieldName && <p className="mt-1 text-xs text-destructive">{formErrors.fieldName}</p>}
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Altitude (m)</label>
            <input
              type="number"
              value={form.altitude}
              onChange={(e) => { setForm({ ...form, altitude: e.target.value }); setFormErrors((er) => ({ ...er, altitude: "" })); }}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              min="10"
              max="500"
            />
            {formErrors.altitude && <p className="mt-1 text-xs text-destructive">{formErrors.altitude}</p>}
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Scheduled Date & Time</label>
            <input
              type="datetime-local"
              value={form.scheduledTime}
              onChange={(e) => { setForm({ ...form, scheduledTime: e.target.value }); setFormErrors((er) => ({ ...er, scheduledTime: "" })); }}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
            {formErrors.scheduledTime && <p className="mt-1 text-xs text-destructive">{formErrors.scheduledTime}</p>}
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => { setShowModal(false); setFormErrors({}); }} className="rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-muted">Cancel</button>
            <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Schedule</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
