import { useState } from "react";
import { useUIStore } from "@/store/uiStore";
import { useFarmStore } from "@/store/farmStore";
import { useToastNotification } from "@/hooks/useToastNotification";
import { Moon, Sun } from "lucide-react";

export default function SettingsPage() {
  const { theme, toggleTheme } = useUIStore();
  const { farm, setFarm } = useFarmStore();
  const { notify } = useToastNotification();
  const [farmName, setFarmName] = useState(farm.name);
  const [location, setLocation] = useState(farm.location);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleSave = () => {
    const errors: Record<string, string> = {};
    if (!farmName.trim()) errors.farmName = "Farm name is required";
    if (!location.trim()) errors.location = "Location is required";
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setFarm({ ...farm, name: farmName, location });
    notify("Settings Saved", "Farm profile updated successfully", "success");
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your farm and application preferences</p>
      </div>

      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-4 text-sm font-semibold text-card-foreground">Appearance</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-card-foreground">Theme</p>
            <p className="text-xs text-muted-foreground">Switch between light and dark mode</p>
          </div>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm text-card-foreground hover:bg-muted"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-4 text-sm font-semibold text-card-foreground">Farm Profile</h3>
        <div className="space-y-4 max-w-md">
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Farm Name</label>
            <input
              value={farmName}
              onChange={(e) => { setFarmName(e.target.value); setFormErrors((er) => ({ ...er, farmName: "" })); }}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
            {formErrors.farmName && <p className="mt-1 text-xs text-destructive">{formErrors.farmName}</p>}
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Location</label>
            <input
              value={location}
              onChange={(e) => { setLocation(e.target.value); setFormErrors((er) => ({ ...er, location: "" })); }}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
            {formErrors.location && <p className="mt-1 text-xs text-destructive">{formErrors.location}</p>}
          </div>
          <button onClick={handleSave} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Save Changes
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-4 text-sm font-semibold text-card-foreground">Notifications</h3>
        <div className="space-y-3">
          {[
            { label: "Weather Alerts", desc: "Get notified about severe weather conditions" },
            { label: "Low Inventory", desc: "Alert when stock falls below minimum" },
            { label: "Harvest Reminders", desc: "Notifications when crops are ready" },
            { label: "Livestock Health", desc: "Health status change notifications" },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <div>
                <p className="text-sm text-card-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <label className="relative inline-flex cursor-pointer">
                <input type="checkbox" defaultChecked className="peer sr-only" />
                <div className="h-5 w-9 rounded-full bg-muted after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-card-foreground/30 after:transition-all peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:bg-primary-foreground" />
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
