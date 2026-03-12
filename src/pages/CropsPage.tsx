import { useState } from "react";
import { useFarmStore } from "@/store/farmStore";
import { useToastNotification } from "@/hooks/useToastNotification";
import { cn } from "@/lib/utils";
import { Download } from "lucide-react";
import FormModal from "@/components/modals/FormModal";
import CustomSelect from "@/components/ui/CustomSelect";
import { exportToCsv } from "@/utils/exportCsv";

const stageLabels = ["seedling", "vegetative", "flowering", "fruiting", "harvest-ready"];
const healthColors: Record<string, string> = {
  healthy: "bg-success/20 text-success",
  warning: "bg-warning/20 text-warning",
  critical: "bg-destructive/20 text-destructive",
};

const fieldOptions = (fields: { id: string; name: string }[]) =>
  fields.map((f) => ({ value: f.id, label: f.name }));

export default function CropsPage() {
  const { crops, fields, addCrop } = useFarmStore();
  const { notify } = useToastNotification();
  const [showModal, setShowModal] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "",
    fieldId: "",
    plantedDate: "",
    expectedHarvest: "",
    estimatedYield: "",
    yieldUnit: "bu/acre",
  });

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = "Crop name is required";
    if (!form.fieldId) errors.fieldId = "Please assign a field";
    if (!form.plantedDate) errors.plantedDate = "Planted date is required";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    const field = fields.find((f) => f.id === form.fieldId);
    addCrop({
      id: `c${Date.now()}`,
      name: form.name,
      fieldId: form.fieldId,
      fieldName: field?.name || "",
      plantedDate: form.plantedDate,
      expectedHarvest: form.expectedHarvest,
      growthStage: "seedling",
      healthStatus: "healthy",
      progress: 5,
      estimatedYield: Number(form.estimatedYield),
      yieldUnit: form.yieldUnit,
    });
    notify("Crop Added", `${form.name} assigned to ${field?.name}`, "success");
    setForm({ name: "", fieldId: "", plantedDate: "", expectedHarvest: "", estimatedYield: "", yieldUnit: "bu/acre" });
    setFormErrors({});
    setShowModal(false);
  };

  const handleExport = () => {
    exportToCsv("crops.csv", crops.map((c) => ({
      name: c.name, field: c.fieldName, planted: c.plantedDate,
      harvest: c.expectedHarvest, stage: c.growthStage, health: c.healthStatus,
      progress: c.progress, yield: c.estimatedYield, unit: c.yieldUnit,
    })));
    notify("Export Complete", "Crop records downloaded as CSV", "info");
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Crop Management</h1>
          <p className="text-sm text-muted-foreground">{crops.length} crops tracked</p>
        </div>
        <div className="flex flex-col md:flex-row gap-2">
          <button onClick={handleExport} className="flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-muted">
            <Download className="h-4 w-4" /> Export
          </button>
          <button onClick={() => setShowModal(true)} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Add Crop
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {crops.map((crop) => (
          <div key={crop.id} className="rounded-lg border border-border bg-card p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-card-foreground">{crop.name}</h3>
              <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", healthColors[crop.healthStatus])}>
                {crop.healthStatus}
              </span>
            </div>
            <p className="mb-3 text-xs text-muted-foreground">{crop.fieldName}</p>
            <div className="mb-2">
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-muted-foreground">Growth Progress</span>
                <span className="font-medium text-card-foreground">{crop.progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${crop.progress}%` }} />
              </div>
            </div>
            <div className="mb-3 flex gap-1">
              {stageLabels.map((stage) => (
                <div
                  key={stage}
                  className={cn(
                    "h-1 flex-1 rounded-full",
                    stageLabels.indexOf(crop.growthStage) >= stageLabels.indexOf(stage) ? "bg-primary" : "bg-muted"
                  )}
                />
              ))}
            </div>
            <div className="space-y-1 text-xs text-muted-foreground">
              <div className="flex justify-between"><span>Planted</span><span className="text-card-foreground">{crop.plantedDate}</span></div>
              <div className="flex justify-between"><span>Expected Harvest</span><span className="text-card-foreground">{crop.expectedHarvest}</span></div>
              <div className="flex justify-between"><span>Est. Yield</span><span className="text-card-foreground">{crop.estimatedYield} {crop.yieldUnit}</span></div>
            </div>
          </div>
        ))}
      </div>

      <FormModal open={showModal} onClose={() => { setShowModal(false); setFormErrors({}); }} title="Add New Crop">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Crop Name</label>
            <input
              value={form.name}
              onChange={(e) => { setForm({ ...form, name: e.target.value }); setFormErrors((er) => ({ ...er, name: "" })); }}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              placeholder="e.g. Corn"
            />
            {formErrors.name && <p className="mt-1 text-xs text-destructive">{formErrors.name}</p>}
          </div>
          <div>
            <CustomSelect
              label="Assign to Field"
              options={fieldOptions(fields)}
              value={form.fieldId}
              onChange={(v) => { setForm({ ...form, fieldId: v }); setFormErrors((er) => ({ ...er, fieldId: "" })); }}
              placeholder="Select a field"
            />
            {formErrors.fieldId && <p className="mt-1 text-xs text-destructive">{formErrors.fieldId}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Planted Date</label>
              <input type="date" value={form.plantedDate}
                onChange={(e) => { setForm({ ...form, plantedDate: e.target.value }); setFormErrors((er) => ({ ...er, plantedDate: "" })); }}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
              {formErrors.plantedDate && <p className="mt-1 text-xs text-destructive">{formErrors.plantedDate}</p>}
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Expected Harvest</label>
              <input type="date" value={form.expectedHarvest}
                onChange={(e) => setForm({ ...form, expectedHarvest: e.target.value })}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Estimated Yield</label>
              <input type="number" value={form.estimatedYield}
                onChange={(e) => setForm({ ...form, estimatedYield: e.target.value })}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" placeholder="180" />
            </div>
            <CustomSelect
              label="Yield Unit"
              options={[
                { value: "bu/acre", label: "bu/acre" },
                { value: "tons/acre", label: "tons/acre" },
                { value: "lbs/acre", label: "lbs/acre" },
                { value: "bushels", label: "bushels" },
              ]}
              value={form.yieldUnit}
              onChange={(v) => setForm({ ...form, yieldUnit: v })}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => { setShowModal(false); setFormErrors({}); }} className="rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-muted">Cancel</button>
            <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Add Crop</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
