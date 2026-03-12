import { useState } from "react";
import { mockFinance, revenueData } from "@/services/mockData";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { DollarSign, TrendingUp, TrendingDown, Wallet, Download } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import FormModal from "@/components/modals/FormModal";
import CustomSelect from "@/components/ui/CustomSelect";
import { exportToCsv } from "@/utils/exportCsv";
import { useToastNotification } from "@/hooks/useToastNotification";

export default function FinancePage() {
  const { notify } = useToastNotification();
  const [records, setRecords] = useState(mockFinance);
  const [showModal, setShowModal] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    type: "income" as string,
    category: "",
    amount: "",
    description: "",
    date: new Date().toISOString().slice(0, 10),
  });

  const totalIncome = records.filter((f) => f.type === "income").reduce((s, f) => s + f.amount, 0);
  const totalExpenses = records.filter((f) => f.type === "expense").reduce((s, f) => s + f.amount, 0);
  const profit = totalIncome - totalExpenses;

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (!form.category.trim()) errors.category = "Category is required";
    if (!form.amount || Number(form.amount) <= 0) errors.amount = "Amount must be greater than 0";
    if (!form.date) errors.date = "Date is required";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setRecords([
      ...records,
      {
        id: `fin${Date.now()}`,
        type: form.type as "income" | "expense",
        category: form.category,
        amount: Number(form.amount),
        date: form.date,
        description: form.description,
      },
    ]);
    notify("Finance Record Added", `${form.type === "income" ? "Income" : "Expense"}: $${Number(form.amount).toLocaleString()}`, "success");
    setForm({ type: "income", category: "", amount: "", description: "", date: new Date().toISOString().slice(0, 10) });
    setFormErrors({});
    setShowModal(false);
  };

  const handleExport = () => {
    exportToCsv("finance-records.csv", records.map((r) => ({
      date: r.date,
      type: r.type,
      category: r.category,
      description: r.description,
      amount: r.amount,
    })));
    notify("Export Complete", "Finance records downloaded as CSV", "info");
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Farm Finance</h1>
          <p className="text-sm text-muted-foreground">Financial overview and tracking</p>
        </div>
        <div className="flex flex-col md:flex-row gap-2">
          <button onClick={handleExport} className="flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-muted">
            <Download className="h-4 w-4" /> Export CSV
          </button>
          <button onClick={() => setShowModal(true)} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Add Record
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Revenue" value={`$${totalIncome.toLocaleString()}`} icon={<TrendingUp className="h-5 w-5" />} trend={{ value: 18, positive: true }} />
        <StatCard title="Total Expenses" value={`$${totalExpenses.toLocaleString()}`} icon={<TrendingDown className="h-5 w-5" />} />
        <StatCard title="Net Profit" value={`$${profit.toLocaleString()}`} icon={<DollarSign className="h-5 w-5" />} trend={{ value: 24, positive: true }} />
        <StatCard title="Cash Flow" value="Positive" subtitle="Healthy financial position" icon={<Wallet className="h-5 w-5" />} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-4">
          <h3 className="mb-4 text-sm font-semibold text-card-foreground">Revenue vs Expenses</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip contentStyle={{ backgroundColor: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--popover-foreground))" }} />
              <Legend />
              <Bar dataKey="revenue" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" fill="hsl(var(--chart-5))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <h3 className="mb-4 text-sm font-semibold text-card-foreground">Cash Flow Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={revenueData.map((d) => ({ ...d, cashFlow: d.revenue - d.expenses }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip contentStyle={{ backgroundColor: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--popover-foreground))" }} />
              <Line type="monotone" dataKey="cashFlow" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Date</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Description</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Category</th>
              <th className="px-4 py-2 text-right text-xs font-medium text-muted-foreground">Amount</th>
            </tr>
          </thead>
          <tbody>
            {records.map((f) => (
              <tr key={f.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                <td className="px-4 py-2 text-muted-foreground">{f.date}</td>
                <td className="px-4 py-2 text-card-foreground">{f.description}</td>
                <td className="px-4 py-2 text-muted-foreground">{f.category}</td>
                <td className={`px-4 py-2 text-right font-medium ${f.type === "income" ? "text-success" : "text-destructive"}`}>
                  {f.type === "income" ? "+" : "-"}${f.amount.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <FormModal open={showModal} onClose={() => { setShowModal(false); setFormErrors({}); }} title="Add Financial Record">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <CustomSelect label="Type" options={[
            { value: "income", label: "Income" }, { value: "expense", label: "Expense" },
          ]} value={form.type} onChange={(v) => setForm({ ...form, type: v })} />
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Category</label>
            <input value={form.category} onChange={(e) => { setForm({ ...form, category: e.target.value }); setFormErrors((er) => ({ ...er, category: "" })); }}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" placeholder="e.g. Crop Sales" />
            {formErrors.category && <p className="mt-1 text-xs text-destructive">{formErrors.category}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Amount ($)</label>
              <input type="number" value={form.amount} onChange={(e) => { setForm({ ...form, amount: e.target.value }); setFormErrors((er) => ({ ...er, amount: "" })); }}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" min="0" />
              {formErrors.amount && <p className="mt-1 text-xs text-destructive">{formErrors.amount}</p>}
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Date</label>
              <input type="date" value={form.date} onChange={(e) => { setForm({ ...form, date: e.target.value }); setFormErrors((er) => ({ ...er, date: "" })); }}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
              {formErrors.date && <p className="mt-1 text-xs text-destructive">{formErrors.date}</p>}
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Description</label>
            <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => { setShowModal(false); setFormErrors({}); }} className="rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-muted">Cancel</button>
            <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Add Record</button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
