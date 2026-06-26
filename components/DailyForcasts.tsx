import { getDailyForecasts } from "@/lib/services/weather-service";
import {groupByDay} from "@/lib/utils/group-by-day";
import { checkWeatherIcon } from "@/lib/utils/checkWeatherIcon";

export async function DailyForcasts({
  lat,
  lon,
}: {
  lat: string;
  lon: string;
}) {
  const dailyForcastData = await getDailyForecasts(lat, lon);
  
  const dailyData = groupByDay(dailyForcastData.list);

  return dailyData
    .slice(0, 8)
    .map((dayData) => (
      <div key={dayData.day}>
        <div
          className="flex items-center justify-between p-4 hover:bg-white/5 rounded-xl transition-all cursor-pointer"
        >
          <span className="w-24 text-[#dae2fd] text-base">
            {dayData.day}
          </span>

          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-[#89ceff]">
              {checkWeatherIcon(dayData.icon)}
            </span>
            <span className="text-sm font-medium text-[#88929b]">{dayData.condition}</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[#dae2fd] font-semibold text-xl">{dayData.maxTemp}°</span>
            <span className="text-[#88929b] text-base">{dayData.minTemp}°</span>
          </div>
        </div>

        <div className="h-px bg-white/5 w-full"></div>
      </div>
    ));
}
