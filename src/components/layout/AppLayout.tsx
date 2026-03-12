import { useEffect, Suspense, useState } from "react";
import { Outlet } from "react-router-dom";
import AppSidebar from "./AppSidebar";
import TopBar from "./TopBar";
import { useUIStore } from "@/store/uiStore";
import { cn } from "@/lib/utils";
import { PageLoader } from "@/App";

export default function AppLayout() {
  const { sidebarOpen, setTheme } = useUIStore();
  const [isMobile, setIsMobile] = useState(false);

  // Set dark mode on mount
  useEffect(() => {
    setTheme("dark");
  }, [setTheme]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      <div
        className={cn(
          "flex min-h-screen flex-col transition-all duration-200",
          (sidebarOpen && !isMobile) ? "ml-60" : "ml-16",
        )}
      >
        {(sidebarOpen && isMobile) &&
          <div className="min-h-screen min-w-[100vw] fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" />
        }
        <TopBar />
        <Suspense fallback={<PageLoader />}>
          <main className="flex-1 overflow-y-auto p-4 md:p-6">
            <Outlet />
          </main>
        </Suspense>
      </div>
    </div>
  );
}
