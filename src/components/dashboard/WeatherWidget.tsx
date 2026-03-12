import { CloudSun, Droplets, Wind, Thermometer } from "lucide-react";
import { useWeather } from "@/hooks/useWeather";

const conditionIcons: Record<string, string> = {
  "Sunny": "☀️",
  "Partly Cloudy": "⛅",
  "Cloudy": "☁️",
  "Rainy": "🌧️",
};

export default function WeatherWidget() {
  const { data: w, isLoading } = useWeather();

  if (isLoading || !w) {
    return (
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-4 text-sm font-semibold text-card-foreground">Weather Overview</h3>
        <div className="space-y-3">
          <div className="h-12 animate-pulse rounded-md bg-muted" />
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((i) => <div key={i} className="h-5 animate-pulse rounded-md bg-muted" />)}
          </div>
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div key={i} className="h-6 animate-pulse rounded-md bg-muted" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-4 text-sm font-semibold text-card-foreground">Weather Overview</h3>

      <div className="mb-4 flex items-center gap-4">
        <div className="text-4xl">{conditionIcons[w.condition] || "🌤️"}</div>
        <div>
          <p className="text-3xl font-bold text-card-foreground">{w.temperature}°F</p>
          <p className="text-sm text-muted-foreground">{w.condition}</p>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-3 gap-2">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Droplets className="h-3.5 w-3.5" /> {w.humidity}%
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Wind className="h-3.5 w-3.5" /> {w.windSpeed} mph
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Thermometer className="h-3.5 w-3.5" /> UV {w.uvIndex}
        </div>
      </div>

      <div className="space-y-1.5">
        {w.forecast.map((day) => (
          <div key={day.day} className="flex items-center justify-between rounded-md px-2 py-1.5 text-xs hover:bg-muted/50">
            <span className="w-10 font-medium text-card-foreground">{day.day}</span>
            <span>{conditionIcons[day.condition] || "🌤️"}</span>
            <span className="text-muted-foreground">{day.low}°</span>
            <div className="mx-1 h-1.5 w-16 rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary/60"
                style={{ width: `${((day.high - day.low) / 30) * 100}%` }}
              />
            </div>
            <span className="text-card-foreground">{day.high}°</span>
            <span className="w-8 text-right text-muted-foreground">{day.rainProbability}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
