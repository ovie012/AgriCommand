import { useState } from "react";
import { mockMarketProducts } from "@/services/mockData";
import { useToastNotification } from "@/hooks/useToastNotification";
import { cn } from "@/lib/utils";
import { Plus, Download } from "lucide-react";
import FormModal from "@/components/modals/FormModal";
import CustomSelect from "@/components/ui/CustomSelect";
import { exportToCsv } from "@/utils/exportCsv";

const statusColors: Record<string, string> = {
  listed: "bg-success/20 text-success",
  sold: "bg-muted text-muted-foreground",
  pending: "bg-warning/20 text-warning",
};

export default function MarketplacePage() {
  const { notify } = useToastNotification();
  const [products, setProducts] = useState(mockMarketProducts);
  const [showModal, setShowModal] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "",
    category: "Grains",
    price: "",
    unit: "lb",
    quantity: "",
  });

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = "Product name is required";
    if (!form.price || Number(form.price) <= 0) errors.price = "Price must be greater than 0";
    if (!form.quantity || Number(form.quantity) <= 0) errors.quantity = "Quantity must be greater than 0";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setProducts([
      ...products,
      {
        id: `mp${Date.now()}`,
        name: form.name,
        category: form.category,
        price: Number(form.price),
        unit: form.unit,
        quantity: Number(form.quantity),
        status: "pending",
        listedDate: new Date().toISOString().slice(0, 10),
      },
    ]);
    notify("Product Listed", `${form.name} listed on marketplace`, "success");
    setForm({ name: "", category: "Grains", price: "", unit: "lb", quantity: "" });
    setFormErrors({});
    setShowModal(false);
  };

  const handleExport = () => {
    exportToCsv("marketplace.csv", products.map((p) => ({
      name: p.name, category: p.category, price: p.price, unit: p.unit,
      quantity: p.quantity, status: p.status, listedDate: p.listedDate,
    })));
    notify("Export Complete", "Marketplace listings downloaded as CSV", "info");
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Marketplace</h1>
          <p className="text-sm text-muted-foreground">{products.length} products listed</p>
        </div>
        <div className="flex flex-col md:flex-row gap-2">
          <button onClick={handleExport} className="flex items-center justify-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-muted">
            <Download className="h-4 w-4" /> Export
          </button>
          <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            <Plus className="h-4 w-4" /> List Product
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <div key={p.id} className="rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/30">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{p.category}</span>
              <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", statusColors[p.status])}>
                {p.status}
              </span>
            </div>
            <h3 className="mb-1 text-sm font-semibold text-card-foreground">{p.name}</h3>
            <p className="text-lg font-bold text-primary">${p.price.toFixed(2)} <span className="text-xs font-normal text-muted-foreground">/ {p.unit}</span></p>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>Qty: {p.quantity.toLocaleString()}</span>
              <span>Listed: {p.listedDate}</span>
            </div>
          </div>
        ))}
      </div>

      <FormModal open={showModal} onClose={() => { setShowModal(false); setFormErrors({}); }} title="List New Product">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Product Name</label>
            <input value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); setFormErrors((er) => ({ ...er, name: "" })); }}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
            {formErrors.name && <p className="mt-1 text-xs text-destructive">{formErrors.name}</p>}
          </div>
          <CustomSelect label="Category" options={[
            { value: "Grains", label: "Grains" }, { value: "Vegetables", label: "Vegetables" },
            { value: "Fruits", label: "Fruits" }, { value: "Dairy", label: "Dairy" },
          ]} value={form.category} onChange={(v) => setForm({ ...form, category: v })} />
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Price ($)</label>
              <input type="number" step="0.01" value={form.price} onChange={(e) => { setForm({ ...form, price: e.target.value }); setFormErrors((er) => ({ ...er, price: "" })); }}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
              {formErrors.price && <p className="mt-1 text-xs text-destructive">{formErrors.price}</p>}
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Unit</label>
              <input value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Quantity</label>
              <input type="number" value={form.quantity} onChange={(e) => { setForm({ ...form, quantity: e.target.value }); setFormErrors((er) => ({ ...er, quantity: "" })); }}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
              {formErrors.quantity && <p className="mt-1 text-xs text-destructive">{formErrors.quantity}</p>}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => { setShowModal(false); setFormErrors({}); }} className="rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-muted">Cancel</button>
            <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">List Product</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
