import { getHourlyForecasts } from "@/lib/services/weather-service";
import { timestampToHour } from "@/lib/utils/format-to-hour";
import { checkWeatherIcon } from "@/lib/utils/checkWeatherIcon";
import type {HourlyForecast} from "@/types/weather";

export async function HourlyForcasts({
  lat,
  lon,
}: {
  lat: string;
  lon: string;
}) {
  const hourlyData = await getHourlyForecasts(lat, lon);

  //console.log("Hourly Data:", JSON.stringify(hourlyData, null, 2));
// Log the hourly data for debugging
  return (hourlyData.list.filter((hourData: HourlyForecast, index: number) => index <= 7).map((hourData: HourlyForecast) => (
    <div
      key={hourData.dt}
      className="flex-shrink-0 w-28 glass-card rounded-2xl p-4 flex flex-col items-center gap-2 border-[#89ceff]/20 bg-[#0ea5e9]/10"
    >
      <span className="text-xs font-medium text-[#dae2fd]">
        {timestampToHour(hourData.dt)}
      </span>

      <span
        className="material-symbols-outlined text-[#89ceff]"
        style={{ fontVariationSettings: "'FILL' 1" }}
      >
        {checkWeatherIcon(hourData.weather[0].icon)}
      </span>

      <span className="text-xl font-semibold text-[#dae2fd]">
        {Math.round(hourData.main.temp)}°
      </span>
    </div>
  )) );
}
