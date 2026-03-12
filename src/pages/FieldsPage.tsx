import { useState } from "react";
import { useFarmStore } from "@/store/farmStore";
import { useToastNotification } from "@/hooks/useToastNotification";
import { cn } from "@/lib/utils";
import { Download } from "lucide-react";
import FormModal from "@/components/modals/FormModal";
import CustomSelect from "@/components/ui/CustomSelect";
import FieldMap from "@/components/fields/FieldMap";
import { exportToCsv } from "@/utils/exportCsv";
import type { Field } from "@/types/farm";

const statusColors: Record<string, string> = {
  planted: "bg-success/20 text-success",
  fallow: "bg-muted text-muted-foreground",
  harvesting: "bg-chart-2/20 text-chart-2",
  preparing: "bg-chart-3/20 text-chart-3",
};

const irrigationColors: Record<string, string> = {
  active: "bg-success/20 text-success",
  inactive: "bg-muted text-muted-foreground",
  scheduled: "bg-chart-3/20 text-chart-3",
};

const cropOptions = [
  { value: "Corn", label: "Corn" },
  { value: "Soybeans", label: "Soybeans" },
  { value: "Wheat", label: "Wheat" },
  { value: "Tomatoes", label: "Tomatoes" },
  { value: "Apples", label: "Apples" },
  { value: "Grapes", label: "Grapes" },
];

const soilOptions = [
  { value: "Loam", label: "Loam" },
  { value: "Clay Loam", label: "Clay Loam" },
  { value: "Sandy Loam", label: "Sandy Loam" },
  { value: "Sandy", label: "Sandy" },
  { value: "Silt Loam", label: "Silt Loam" },
];

export default function FieldsPage() {
  const { fields, addField } = useFarmStore();
  const { notify } = useToastNotification();
  const [showModal, setShowModal] = useState(false);
  const [selectedField, setSelectedField] = useState<Field | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "",
    size: "",
    cropType: "Corn",
    soilType: "Loam",
  });

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = "Field name is required";
    if (!form.size || Number(form.size) <= 0) errors.size = "Size must be greater than 0";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    addField({
      id: `f${Date.now()}`,
      name: form.name,
      size: Number(form.size),
      sizeUnit: "acres",
      cropType: form.cropType,
      soilType: form.soilType,
      irrigationStatus: "inactive",
      status: "preparing",
    });
    notify("Field Added", `${form.name} has been registered`, "success");
    setForm({ name: "", size: "", cropType: "Corn", soilType: "Loam" });
    setFormErrors({});
    setShowModal(false);
  };

  const handleExport = () => {
    exportToCsv("fields.csv", fields.map((f) => ({
      name: f.name, size: f.size, unit: f.sizeUnit, crop: f.cropType,
      soil: f.soilType, irrigation: f.irrigationStatus, status: f.status,
    })));
    notify("Export Complete", "Fields data downloaded as CSV", "info");
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Fields</h1>
          <p className="text-sm text-muted-foreground">{fields.length} registered fields</p>
        </div>
        <div className="flex flex-col md:flex-row gap-2">
          <button onClick={handleExport} className="flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-muted">
            <Download className="h-4 w-4" /> Export
          </button>
          <button onClick={() => setShowModal(true)} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Add Field
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-border overflow-hidden z-0">
        <FieldMap onFieldSelect={setSelectedField} selectedFieldId={selectedField?.id} enableDrawing height="350px" />
      </div>

      {selectedField && (
        <div className="rounded-lg border border-primary/30 bg-card p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-card-foreground">{selectedField.name}</h3>
            <button onClick={() => setSelectedField(null)} className="text-xs text-muted-foreground hover:text-foreground">Close</button>
          </div>
          <div className="grid gap-2 sm:grid-cols-5 text-xs">
            <div><span className="text-muted-foreground">Size:</span> <span className="text-card-foreground font-medium">{selectedField.size} {selectedField.sizeUnit}</span></div>
            <div><span className="text-muted-foreground">Crop:</span> <span className="text-card-foreground font-medium">{selectedField.cropType}</span></div>
            <div><span className="text-muted-foreground">Soil:</span> <span className="text-card-foreground font-medium">{selectedField.soilType}</span></div>
            <div><span className="text-muted-foreground">Status:</span> <span className={cn("ml-1 rounded-full px-2 py-0.5 text-[10px] font-medium", statusColors[selectedField.status])}>{selectedField.status}</span></div>
            <div><span className="text-muted-foreground">Irrigation:</span> <span className={cn("ml-1 rounded-full px-2 py-0.5 text-[10px] font-medium", irrigationColors[selectedField.irrigationStatus])}>{selectedField.irrigationStatus}</span></div>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fields.map((f) => (
          <div
            key={f.id}
            className={cn(
              "cursor-pointer rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/30",
              selectedField?.id === f.id && "border-primary/50 bg-primary/5"
            )}
            onClick={() => setSelectedField(f)}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-card-foreground">{f.name}</h3>
              <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", statusColors[f.status])}>{f.status}</span>
            </div>
            <div className="space-y-1.5 text-xs text-muted-foreground">
              <div className="flex justify-between"><span>Size</span><span className="text-card-foreground">{f.size} {f.sizeUnit}</span></div>
              <div className="flex justify-between"><span>Crop</span><span className="text-card-foreground">{f.cropType}</span></div>
              <div className="flex justify-between"><span>Soil</span><span className="text-card-foreground">{f.soilType}</span></div>
              <div className="flex justify-between">
                <span>Irrigation</span>
                <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", irrigationColors[f.irrigationStatus])}>{f.irrigationStatus}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <FormModal open={showModal} onClose={() => { setShowModal(false); setFormErrors({}); }} title="Add New Field">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Field Name</label>
            <input
              value={form.name}
              onChange={(e) => { setForm({ ...form, name: e.target.value }); setFormErrors((er) => ({ ...er, name: "" })); }}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              placeholder="e.g. North Ridge"
            />
            {formErrors.name && <p className="mt-1 text-xs text-destructive">{formErrors.name}</p>}
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Size (acres)</label>
            <input
              type="number"
              value={form.size}
              onChange={(e) => { setForm({ ...form, size: e.target.value }); setFormErrors((er) => ({ ...er, size: "" })); }}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              placeholder="100"
              min="1"
            />
            {formErrors.size && <p className="mt-1 text-xs text-destructive">{formErrors.size}</p>}
          </div>
          <CustomSelect label="Crop Type" options={cropOptions} value={form.cropType} onChange={(v) => setForm({ ...form, cropType: v })} />
          <CustomSelect label="Soil Type" options={soilOptions} value={form.soilType} onChange={(v) => setForm({ ...form, soilType: v })} />
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => { setShowModal(false); setFormErrors({}); }} className="rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-muted">Cancel</button>
            <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Add Field</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
