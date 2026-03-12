import { useState } from "react";
import { useFarmStore } from "@/store/farmStore";
import { useToastNotification } from "@/hooks/useToastNotification";
import { cn } from "@/lib/utils";
import { Download } from "lucide-react";
import FormModal from "@/components/modals/FormModal";
import CustomSelect from "@/components/ui/CustomSelect";
import { exportToCsv } from "@/utils/exportCsv";

const healthColors: Record<string, string> = {
  healthy: "bg-success/20 text-success",
  sick: "bg-destructive/20 text-destructive",
  "under-treatment": "bg-warning/20 text-warning",
};

export default function LivestockPage() {
  const { livestock, addAnimal } = useFarmStore();
  const { notify } = useToastNotification();
  const [showModal, setShowModal] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    tag: "",
    type: "Cattle",
    breed: "",
    age: "",
    weight: "",
    group: "Dairy",
  });

  const groups = livestock.reduce<Record<string, typeof livestock>>((acc, a) => {
    (acc[a.group] = acc[a.group] || []).push(a);
    return acc;
  }, {});

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (!form.tag.trim()) errors.tag = "Tag ID is required";
    if (!form.breed.trim()) errors.breed = "Breed is required";
    if (!form.age || Number(form.age) < 0) errors.age = "Valid age is required";
    if (!form.weight || Number(form.weight) <= 0) errors.weight = "Valid weight is required";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    addAnimal({
      id: `l${Date.now()}`,
      tag: form.tag,
      type: form.type,
      breed: form.breed,
      age: Number(form.age),
      weight: Number(form.weight),
      healthStatus: "healthy",
      lastCheckup: new Date().toISOString().slice(0, 10),
      group: form.group,
    });
    notify("Animal Registered", `${form.breed} (${form.tag}) added to ${form.group}`, "success");
    setForm({ tag: "", type: "Cattle", breed: "", age: "", weight: "", group: "Dairy" });
    setFormErrors({});
    setShowModal(false);
  };

  const handleExport = () => {
    exportToCsv("livestock.csv", livestock.map((a) => ({
      tag: a.tag, type: a.type, breed: a.breed, age: a.age,
      weight: a.weight, health: a.healthStatus, lastCheckup: a.lastCheckup, group: a.group,
    })));
    notify("Export Complete", "Livestock records downloaded as CSV", "info");
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Livestock</h1>
          <p className="text-sm text-muted-foreground">{livestock.length} animals registered</p>
        </div>
        <div className="flex flex-col md:flex-row gap-2">
          <button onClick={handleExport} className="flex items-center justify-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-muted">
            <Download className="h-4 w-4" /> Export
          </button>
          <button onClick={() => setShowModal(true)} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Register Animal
          </button>
        </div>
      </div>

      {Object.entries(groups).map(([group, animals]) => (
        <div key={group}>
          <h2 className="mb-3 text-sm font-semibold text-foreground">{group} ({animals.length})</h2>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Tag</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Breed</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Age</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Weight</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Health</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Last Checkup</th>
                </tr>
              </thead>
              <tbody>
                {animals.map((a) => (
                  <tr key={a.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                    <td className="px-4 py-2 font-mono text-xs text-card-foreground">{a.tag}</td>
                    <td className="px-4 py-2 text-card-foreground">{a.breed}</td>
                    <td className="px-4 py-2 text-muted-foreground">{a.age}y</td>
                    <td className="px-4 py-2 text-muted-foreground">{a.weight} lbs</td>
                    <td className="px-4 py-2">
                      <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", healthColors[a.healthStatus])}>
                        {a.healthStatus}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-muted-foreground">{a.lastCheckup}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      <FormModal open={showModal} onClose={() => { setShowModal(false); setFormErrors({}); }} title="Register Animal">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Tag ID</label>
              <input value={form.tag}
                onChange={(e) => { setForm({ ...form, tag: e.target.value }); setFormErrors((er) => ({ ...er, tag: "" })); }}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                placeholder="e.g. HF-003" />
              {formErrors.tag && <p className="mt-1 text-xs text-destructive">{formErrors.tag}</p>}
            </div>
            <CustomSelect label="Animal Type" options={[
              { value: "Cattle", label: "Cattle" }, { value: "Sheep", label: "Sheep" },
              { value: "Pig", label: "Pig" }, { value: "Poultry", label: "Poultry" },
            ]} value={form.type} onChange={(v) => setForm({ ...form, type: v })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Breed</label>
            <input value={form.breed}
              onChange={(e) => { setForm({ ...form, breed: e.target.value }); setFormErrors((er) => ({ ...er, breed: "" })); }}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              placeholder="e.g. Holstein Friesian" />
            {formErrors.breed && <p className="mt-1 text-xs text-destructive">{formErrors.breed}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Age (years)</label>
              <input type="number" value={form.age}
                onChange={(e) => { setForm({ ...form, age: e.target.value }); setFormErrors((er) => ({ ...er, age: "" })); }}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" min="0" />
              {formErrors.age && <p className="mt-1 text-xs text-destructive">{formErrors.age}</p>}
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Weight (lbs)</label>
              <input type="number" value={form.weight}
                onChange={(e) => { setForm({ ...form, weight: e.target.value }); setFormErrors((er) => ({ ...er, weight: "" })); }}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" min="0" />
              {formErrors.weight && <p className="mt-1 text-xs text-destructive">{formErrors.weight}</p>}
            </div>
          </div>
          <CustomSelect label="Group" options={[
            { value: "Dairy", label: "Dairy" }, { value: "Beef", label: "Beef" },
            { value: "Wool", label: "Wool" }, { value: "Pork", label: "Pork" }, { value: "Eggs", label: "Eggs" },
          ]} value={form.group} onChange={(v) => setForm({ ...form, group: v })} />
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => { setShowModal(false); setFormErrors({}); }} className="rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-muted">Cancel</button>
            <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Register</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
