import { useQuery } from "@tanstack/react-query";
import { fetchWeatherData } from "@/services/weatherService";

export function useWeather() {
  return useQuery({
    queryKey: ["weather"],
    queryFn: fetchWeatherData,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000,
    retry: 2,
    refetchOnWindowFocus: false,
  });
}
