import { useWeather } from "@/hooks/useWeather";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { CloudSun, Droplets, Wind, Thermometer, Sun } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import { SkeletonStatCards, SkeletonChart } from "@/components/ui/Skeletons";

const conditionIcons: Record<string, string> = {
  Sunny: "☀️", "Partly Cloudy": "⛅", Cloudy: "☁️", Rainy: "🌧️",
};

export default function WeatherPage() {
  const { data: w, isLoading, error } = useWeather();

  if (isLoading) {
    return (
      <div className="animate-fade-in space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Weather Intelligence</h1>
          <p className="text-sm text-muted-foreground">Loading weather data...</p>
        </div>
        <SkeletonStatCards count={5} />
        <div className="grid gap-4 lg:grid-cols-2">
          <SkeletonChart />
          <SkeletonChart />
        </div>
      </div>
    );
  }

  if (error || !w) {
    return (
      <div className="animate-fade-in space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Weather Intelligence</h1>
          <p className="text-sm text-destructive">Failed to load weather data. Please try again later.</p>
        </div>
      </div>
    );
  }

  const tempData = w.forecast.map((d) => ({ day: d.day, high: d.high, low: d.low }));
  const rainData = w.forecast.map((d) => ({ day: d.day, rain: d.rainProbability }));

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Weather Intelligence</h1>
        <p className="text-sm text-muted-foreground">Current conditions and 7-day forecast</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard title="Temperature" value={`${w.temperature}°F`} icon={<Thermometer className="h-5 w-5" />} />
        <StatCard title="Humidity" value={`${w.humidity}%`} icon={<Droplets className="h-5 w-5" />} />
        <StatCard title="Wind" value={`${w.windSpeed} mph`} icon={<Wind className="h-5 w-5" />} />
        <StatCard title="Rain Chance" value={`${w.rainProbability}%`} icon={<CloudSun className="h-5 w-5" />} />
        <StatCard title="UV Index" value={w.uvIndex} icon={<Sun className="h-5 w-5" />} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-4">
          <h3 className="mb-4 text-sm font-semibold text-card-foreground">Temperature Forecast</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={tempData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip contentStyle={{ backgroundColor: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--popover-foreground))" }} />
              <Line type="monotone" dataKey="high" stroke="hsl(var(--chart-5))" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="low" stroke="hsl(var(--chart-3))" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <h3 className="mb-4 text-sm font-semibold text-card-foreground">Rain Probability</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={rainData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip contentStyle={{ backgroundColor: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--popover-foreground))" }} />
              <Bar dataKey="rain" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Forecast Cards */}
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-4 lg:grid-cols-7">
        {w.forecast.map((d) => (
          <div key={d.day} className="rounded-lg border border-border bg-card p-3 text-center">
            <p className="text-xs font-medium text-card-foreground">{d.day}</p>
            <p className="my-2 text-2xl">{conditionIcons[d.condition] || "🌤️"}</p>
            <p className="text-sm font-semibold text-card-foreground">{d.high}°</p>
            <p className="text-xs text-muted-foreground">{d.low}°</p>
            <p className="mt-1 text-[10px] text-muted-foreground">{d.rainProbability}% rain</p>
          </div>
        ))}
      </div>
    </div>
  );
}
