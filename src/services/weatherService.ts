import type { WeatherData } from "@/types/farm";
import { mockWeather } from "./mockData";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY as string | undefined;
const FARM_LAT = 41.9779;
const FARM_LON = -91.6656;

interface OpenWeatherCurrent {
  main: { temp: number; humidity: number };
  wind: { speed: number };
  weather: { main: string; description: string }[];
  uvi?: number;
}

interface OpenWeatherDaily {
  dt: number;
  temp: { min: number; max: number };
  weather: { main: string }[];
  pop: number;
}

function mapCondition(main: string): string {
  const map: Record<string, string> = {
    Clear: "Sunny",
    Clouds: "Cloudy",
    Rain: "Rainy",
    Drizzle: "Rainy",
    Thunderstorm: "Rainy",
    Snow: "Cloudy",
    Mist: "Cloudy",
    Fog: "Cloudy",
  };
  return map[main] || "Partly Cloudy";
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export async function fetchWeatherData(): Promise<WeatherData> {
  if (!API_KEY) {
    // Simulate async delay for mock data
    await new Promise((r) => setTimeout(r, 800));
    return mockWeather;
  }

  try {
    // Current weather
    const currentRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${FARM_LAT}&lon=${FARM_LON}&appid=${API_KEY}&units=imperial`
    );
    if (!currentRes.ok) throw new Error("Weather API error");
    const current: OpenWeatherCurrent = await currentRes.json();

    // 5-day forecast (free tier)
    const forecastRes = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${FARM_LAT}&lon=${FARM_LON}&appid=${API_KEY}&units=imperial`
    );
    if (!forecastRes.ok) throw new Error("Forecast API error");
    const forecastJson = await forecastRes.json();

    // Group forecast by day
    const dailyMap = new Map<string, { highs: number[]; lows: number[]; conditions: string[]; pops: number[] }>();
    for (const item of forecastJson.list) {
      const date = new Date(item.dt * 1000);
      const dayKey = date.toISOString().slice(0, 10);
      if (!dailyMap.has(dayKey)) {
        dailyMap.set(dayKey, { highs: [], lows: [], conditions: [], pops: [] });
      }
      const d = dailyMap.get(dayKey)!;
      d.highs.push(item.main.temp_max);
      d.lows.push(item.main.temp_min);
      d.conditions.push(item.weather[0].main);
      d.pops.push((item.pop || 0) * 100);
    }

    const forecast = Array.from(dailyMap.entries())
      .slice(0, 7)
      .map(([dateStr, d]) => {
        const date = new Date(dateStr);
        return {
          day: DAYS[date.getDay()],
          high: Math.round(Math.max(...d.highs)),
          low: Math.round(Math.min(...d.lows)),
          condition: mapCondition(d.conditions[0]),
          rainProbability: Math.round(Math.max(...d.pops)),
        };
      });

    return {
      temperature: Math.round(current.main.temp),
      humidity: current.main.humidity,
      windSpeed: Math.round(current.wind.speed),
      condition: mapCondition(current.weather[0].main),
      rainProbability: forecast[0]?.rainProbability || 0,
      uvIndex: current.uvi || 5,
      forecast,
    };
  } catch {
    // Fallback to mock data
    return mockWeather;
  }
}
