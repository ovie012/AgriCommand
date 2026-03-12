import { useState } from "react";
import { mockInventory } from "@/services/mockData";
import { useToastNotification } from "@/hooks/useToastNotification";
import { cn } from "@/lib/utils";
import { AlertTriangle, Download } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from "recharts";
import FormModal from "@/components/modals/FormModal";
import CustomSelect from "@/components/ui/CustomSelect";
import { exportToCsv } from "@/utils/exportCsv";

const categoryColors: Record<string, string> = {
  seeds: "bg-success/20 text-success",
  fertilizer: "bg-chart-2/20 text-chart-2",
  equipment: "bg-chart-3/20 text-chart-3",
  pesticide: "bg-chart-4/20 text-chart-4",
};

export default function InventoryPage() {
  const { notify } = useToastNotification();
  const [items, setItems] = useState(mockInventory);
  const [showModal, setShowModal] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "",
    category: "seeds" as string,
    quantity: "",
    unit: "lbs",
    minStock: "",
    supplier: "",
  });

  const lowStock = items.filter((i) => i.quantity <= i.minStock);
  const stockData = items.map((i) => ({
    name: i.name.length > 12 ? i.name.slice(0, 12) + "…" : i.name,
    quantity: i.quantity,
    isLow: i.quantity <= i.minStock,
  }));

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = "Item name is required";
    if (!form.quantity || Number(form.quantity) <= 0) errors.quantity = "Quantity must be greater than 0";
    if (!form.supplier.trim()) errors.supplier = "Supplier is required";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setItems([
      ...items,
      {
        id: `inv${Date.now()}`,
        name: form.name,
        category: form.category as any,
        quantity: Number(form.quantity),
        unit: form.unit,
        minStock: Number(form.minStock),
        supplier: form.supplier,
        lastRestocked: new Date().toISOString().slice(0, 10),
      },
    ]);
    notify("Item Added", `${form.name} added to inventory`, "success");
    setForm({ name: "", category: "seeds", quantity: "", unit: "lbs", minStock: "", supplier: "" });
    setFormErrors({});
    setShowModal(false);
  };

  const handleExport = () => {
    exportToCsv("inventory.csv", items.map((i) => ({
      name: i.name, category: i.category, quantity: i.quantity, unit: i.unit,
      minStock: i.minStock, supplier: i.supplier, lastRestocked: i.lastRestocked,
    })));
    notify("Export Complete", "Inventory records downloaded as CSV", "info");
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Inventory</h1>
          <p className="text-sm text-muted-foreground">{items.length} items tracked</p>
        </div>
        <div className="flex flex-col md:flex-row gap-2">
          <button onClick={handleExport} className="flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-muted">
            <Download className="h-4 w-4" /> Export
          </button>
          <button onClick={() => setShowModal(true)} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Add Item
          </button>
        </div>
      </div>

      {lowStock.length > 0 && (
        <div className="flex items-center gap-2 rounded-md border border-warning/30 bg-warning/10 p-3">
          <AlertTriangle className="h-4 w-4 text-warning" />
          <p className="text-sm text-warning">{lowStock.length} item(s) below minimum stock level</p>
        </div>
      )}

      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-4 text-sm font-semibold text-card-foreground">Stock Levels</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={stockData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
            <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
            <Tooltip contentStyle={{ backgroundColor: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--popover-foreground))" }} />
            <Bar dataKey="quantity" radius={[4, 4, 0, 0]}>
              {stockData.map((entry, i) => (
                <Cell key={i} fill={entry.isLow ? "hsl(var(--destructive))" : "hsl(var(--primary))"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Item</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Category</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Quantity</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Min Stock</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Supplier</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Last Restocked</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className={cn("border-b border-border last:border-0 hover:bg-muted/30", item.quantity <= item.minStock && "bg-destructive/5")}>
                <td className="px-4 py-2 text-card-foreground">{item.name}</td>
                <td className="px-4 py-2">
                  <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium capitalize", categoryColors[item.category])}>{item.category}</span>
                </td>
                <td className="px-4 py-2 text-card-foreground">{item.quantity} {item.unit}</td>
                <td className="px-4 py-2 text-muted-foreground">{item.minStock} {item.unit}</td>
                <td className="px-4 py-2 text-muted-foreground">{item.supplier}</td>
                <td className="px-4 py-2 text-muted-foreground">{item.lastRestocked}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <FormModal open={showModal} onClose={() => { setShowModal(false); setFormErrors({}); }} title="Add Inventory Item">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Item Name</label>
            <input value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); setFormErrors((er) => ({ ...er, name: "" })); }}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" placeholder="e.g. Corn Seeds" />
            {formErrors.name && <p className="mt-1 text-xs text-destructive">{formErrors.name}</p>}
          </div>
          <CustomSelect label="Category" options={[
            { value: "seeds", label: "Seeds" }, { value: "fertilizer", label: "Fertilizer" },
            { value: "equipment", label: "Equipment" }, { value: "pesticide", label: "Pesticide" },
          ]} value={form.category} onChange={(v) => setForm({ ...form, category: v })} />
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Quantity</label>
              <input type="number" value={form.quantity} onChange={(e) => { setForm({ ...form, quantity: e.target.value }); setFormErrors((er) => ({ ...er, quantity: "" })); }}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" min="0" />
              {formErrors.quantity && <p className="mt-1 text-xs text-destructive">{formErrors.quantity}</p>}
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Unit</label>
              <input value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Min Stock</label>
              <input type="number" value={form.minStock} onChange={(e) => setForm({ ...form, minStock: e.target.value })}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" min="0" />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Supplier</label>
            <input value={form.supplier} onChange={(e) => { setForm({ ...form, supplier: e.target.value }); setFormErrors((er) => ({ ...er, supplier: "" })); }}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" placeholder="Supplier name" />
            {formErrors.supplier && <p className="mt-1 text-xs text-destructive">{formErrors.supplier}</p>}
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => { setShowModal(false); setFormErrors({}); }} className="rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-muted">Cancel</button>
            <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Add Item</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
