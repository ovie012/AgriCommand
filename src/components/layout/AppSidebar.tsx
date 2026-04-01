import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  LayoutDashboard, Tractor, Map, Sprout, Beef, CloudSun, Droplets,
  Bug, Package, Store, DollarSign, BarChart3, Settings, ChevronLeft,
  Leaf, Plane, Layers,
} from "lucide-react";
import { useUIStore } from "@/store/uiStore";
import { cn } from "@/lib/utils";

const navSections = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", path: "/", icon: LayoutDashboard },
    ],
  },
  {
    label: "Operations",
    items: [
      { label: "Farm", path: "/farm", icon: Tractor },
      { label: "Fields", path: "/fields", icon: Map },
      { label: "Crops", path: "/crops", icon: Sprout },
      { label: "Livestock", path: "/livestock", icon: Beef },
    ],
  },
  {
    label: "Environment",
    items: [
      { label: "Weather", path: "/weather", icon: CloudSun },
      { label: "Irrigation", path: "/irrigation", icon: Droplets },
      { label: "Pest Monitor", path: "/pest-monitoring", icon: Bug },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { label: "Digital Twin", path: "/digital-twin", icon: Layers },
      { label: "Drone Monitor", path: "/drone-monitoring", icon: Plane },
    ],
  },
  {
    label: "Business",
    items: [
      { label: "Inventory", path: "/inventory", icon: Package },
      { label: "Marketplace", path: "/marketplace", icon: Store },
      { label: "Finance", path: "/finance", icon: DollarSign },
      { label: "Analytics", path: "/analytics", icon: BarChart3 },
    ],
  },
  {
    label: "System",
    items: [
      { label: "Settings", path: "/settings", icon: Settings },
    ],
  },
];

export default function AppSidebar() {
  const { sidebarOpen, toggleSidebar, setSidebarOpen } = useUIStore();
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();
  
    useEffect(() => {
      const handleResize = () => {
        if (window.innerWidth < 1024) {
          setSidebarOpen(false);
        } else {
          setSidebarOpen(true);
        }
      };
      window.addEventListener("resize", handleResize);
      handleResize();
      return () => window.removeEventListener("resize", handleResize);
    }, []);
  
    useEffect(() => {
      const handleResize = () => {
        if (window.innerWidth < 800) {
          setIsMobile(true);
        } else {
          setIsMobile(false);
        }
      };
      window.addEventListener("resize", handleResize);
      handleResize();
      return () => window.removeEventListener("resize", handleResize);
    }, []);

    function closeSidebarOnMobile() {
      if (isMobile) {
        setSidebarOpen(false);
      }
    }

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-sidebar-border bg-sidebar transition-all duration-200",
        sidebarOpen ? "w-60" : "w-16",
        (sidebarOpen && isMobile) && "w-45"
      )}
    >
      {/* Logo */}
      <div className="flex h-14 items-center gap-2 border-b border-sidebar-border px-4">
        <Leaf className="h-6 w-6 shrink-0 text-primary" />
        {sidebarOpen && (
          <span className="text-sm font-bold tracking-tight text-sidebar-foreground">
            AgriCommand
          </span>
        )}
        <button
          onClick={toggleSidebar}
          className={cn(!sidebarOpen && "hidden lg:block" ,"ml-auto rounded-md p-1 text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground")}
        >
          <ChevronLeft
            className={cn("h-4 w-4 transition-transform", !sidebarOpen && "rotate-180")}
          />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-2 scrollbar-thin">
        {navSections.map((section) => (
          <div key={section.label} className="mb-1">
            {sidebarOpen && (
              <p className="px-4 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/40">
                {section.label}
              </p>
            )}
            {section.items.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => { closeSidebarOnMobile(); }}
                  className={cn(
                    "mx-2 mb-0.5 flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                    active
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {sidebarOpen && <span>{item.label}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}
