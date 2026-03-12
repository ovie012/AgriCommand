import { Bell, Menu, Moon, Sun, Search } from "lucide-react";
import { useUIStore } from "@/store/uiStore";
import { useNotificationStore } from "@/store/notificationStore";
import { useFarmStore } from "@/store/farmStore";
import { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

interface SearchResult {
  id: string;
  name: string;
  type: "field" | "crop" | "livestock" | "inventory";
  route: string;
}

export default function TopBar() {
  const { theme, toggleTheme, sidebarOpen, toggleSidebar } = useUIStore();
  const [isMobile, setIsMobile] = useState(false);
  const { notifications, markAllRead } = useNotificationStore();
  const { fields, crops, livestock } = useFarmStore();
  const unreadCount = notifications.filter((n) => !n.read).length;
  const [showNotifs, setShowNotifs] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifs(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearch(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const searchResults = useMemo<SearchResult[]>(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    const results: SearchResult[] = [];

    fields.forEach((f) => {
      if (f.name.toLowerCase().includes(q) || f.cropType.toLowerCase().includes(q)) {
        results.push({ id: f.id, name: f.name, type: "field", route: "/fields" });
      }
    });
    crops.forEach((c) => {
      if (c.name.toLowerCase().includes(q) || c.fieldName.toLowerCase().includes(q)) {
        results.push({ id: c.id, name: c.name, type: "crop", route: "/crops" });
      }
    });
    livestock.forEach((l) => {
      if (l.tag.toLowerCase().includes(q) || l.breed.toLowerCase().includes(q) || l.type.toLowerCase().includes(q)) {
        results.push({ id: l.id, name: `${l.tag} - ${l.breed}`, type: "livestock", route: "/livestock" });
      }
    });

    return results.slice(0, 10);
  }, [searchQuery, fields, crops, livestock]);

  const handleSearchSelect = (result: SearchResult) => {
    navigate(result.route);
    setSearchQuery("");
    setShowSearch(false);
  };

  const typeColors: Record<string, string> = {
    field: "bg-primary/20 text-primary",
    crop: "bg-success/20 text-success",
    livestock: "bg-chart-3/20 text-chart-3",
    inventory: "bg-chart-2/20 text-chart-2",
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-card px-4">
      <button
        onClick={toggleSidebar}
        className={cn(sidebarOpen && "hidden lg:block" ,"rounded-md p-2 text-muted-foreground hover:bg-muted lg:hidden")}
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Search */}
      <div className="relative flex-1 max-w-md" ref={searchRef}>
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search farms, crops, fields..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setShowSearch(true);
          }}
          onFocus={() => setShowSearch(true)}
          className="h-9 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
        />
        {showSearch && searchResults.length > 0 && (
          <div className={cn(
            "absolute left-0 top-full mt-1 w-full rounded-lg border border-border bg-popover shadow-lg z-50",
            isMobile ? "min-w-52" : ""
          )}>
            <div className="max-h-64 overflow-y-auto">
              {searchResults.map((r) => (
                <button
                  key={`${r.type}-${r.id}`}
                  onClick={() => handleSearchSelect(r)}
                  className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-muted/50"
                >
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium capitalize ${typeColors[r.type]}`}>
                    {r.type}
                  </span>
                  <span className="text-popover-foreground">{r.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        {showSearch && searchQuery.trim() && searchResults.length === 0 && (
          <div className="absolute left-0 top-full mt-1 w-full rounded-lg border border-border bg-popover p-3 shadow-lg z-50">
            <p className="text-xs text-muted-foreground">No results found for "{searchQuery}"</p>
          </div>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="rounded-md p-2 text-muted-foreground hover:bg-muted"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifs(!showNotifs)}
            className="relative rounded-md p-2 text-muted-foreground hover:bg-muted"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifs && (
            <div className={cn(
              "absolute right-0 top-full mt-2 w-80 rounded-lg border border-border bg-popover shadow-lg z-50",
              isMobile ? "right-[-40px] w-72" : "",
              (window.innerWidth < 375) ? "w-60" : ""
            )}>
              <div className="flex items-center justify-between border-b border-border p-3">
                <span className="text-sm font-semibold text-popover-foreground">Notifications</span>
                <button
                  onClick={markAllRead}
                  className="text-xs text-primary hover:underline"
                >
                  Mark all read
                </button>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="p-3 text-xs text-muted-foreground">No notifications</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`border-b border-border p-3 last:border-0 ${!n.read ? "bg-accent/30" : ""}`}
                    >
                      <p className="text-sm font-medium text-popover-foreground">{n.title}</p>
                      <p className="text-xs text-muted-foreground">{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User avatar */}
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
          <img src="/rounded-logo.png" alt="agri command logo" />
        </div>
      </div>
    </header>
  );
}
