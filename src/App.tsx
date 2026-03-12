import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AppLayout from "@/components/layout/AppLayout";

const DashboardPage = lazy(() => import("./pages/Index"));
const FarmPage = lazy(() => import("./pages/FarmPage"));
const FieldsPage = lazy(() => import("./pages/FieldsPage"));
const CropsPage = lazy(() => import("./pages/CropsPage"));
const LivestockPage = lazy(() => import("./pages/LivestockPage"));
const WeatherPage = lazy(() => import("./pages/WeatherPage"));
const IrrigationPage = lazy(() => import("./pages/IrrigationPage"));
const PestMonitoringPage = lazy(() => import("./pages/PestMonitoringPage"));
const InventoryPage = lazy(() => import("./pages/InventoryPage"));
const MarketplacePage = lazy(() => import("./pages/MarketplacePage"));
const FinancePage = lazy(() => import("./pages/FinancePage"));
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));
const DigitalTwinPage = lazy(() => import("./pages/DigitalTwinPage"));
const DroneMonitoringPage = lazy(() => import("./pages/DroneMonitoringPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

export function PageLoader() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-primary"></div>
      <p className="text-sm text-muted-foreground">Loading data...</p>
    </div>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        {/* <Suspense fallback={<PageLoader />}> */}
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/farm" element={<FarmPage />} />
              <Route path="/fields" element={<FieldsPage />} />
              <Route path="/crops" element={<CropsPage />} />
              <Route path="/livestock" element={<LivestockPage />} />
              <Route path="/weather" element={<WeatherPage />} />
              <Route path="/irrigation" element={<IrrigationPage />} />
              <Route path="/pest-monitoring" element={<PestMonitoringPage />} />
              <Route path="/inventory" element={<InventoryPage />} />
              <Route path="/marketplace" element={<MarketplacePage />} />
              <Route path="/finance" element={<FinancePage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/digital-twin" element={<DigitalTwinPage />} />
              <Route path="/drone-monitoring" element={<DroneMonitoringPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        {/* </Suspense> */}
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
