import { WeatherElements } from "@/components/home-page/WeatherElements";
import { getWeatherByCity } from "@/lib/services/weather-service";
import { Suspense } from "react";
import { checkWeatherIcon } from "@/lib/utils/checkWeatherIcon";
import { formatWeatherDate } from "@/lib/utils/format-weather-date";
import { getAirQuality } from "@/lib/services/weather-service";
import { getAqiLabel } from "@/lib/utils/get-aqi-label";
import { HourlyForcasts } from "@/components/home-page/HourlyForcasts";
import { DailyForcasts } from "@/components/home-page/DailyForcasts";
import { SearchSection } from "@/components/home-page/SearchSection";
import { SunMoonCard } from "@/components/home-page/SunMoonCard";

export default async function HomePage({ searchParams }: { searchParams: Promise<{ city?: string }> }) {
  const city = (await searchParams).city;
  const weatherData = await getWeatherByCity(city || "Aba");

  const { lat, lon } = weatherData.coord;

  const airQualityData = await getAirQuality(lat.toString(), lon.toString());

  return (
    <>
      {/* TOP NAV */}

      <main className="max-w-7xl mx-auto px-6 py-10 flex flex-col gap-10">
        {/* Search Section */}
       <SearchSection />
        {/* Main Content Area: Bento-style Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary Weather Card (Prominent) */}
          <section className="lg:col-span-8 flex flex-col">
            <div className="glass-card rounded-3xl p-10 relative overflow-hidden flex flex-col justify-between min-h-[480px] shadow-[0_30px_60px_-15px_rgba(14,165,233,0.2)]">
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-[#89ceff]">
                      near_me
                    </span>

                    <h1 className="text-3xl md:text-6xl font-bold text-[#dae2fd]">
                      {weatherData.name},<br /> {weatherData.sys.country}
                    </h1>
                  </div>

                  <p className="text-lg text-[#bec8d2]">
                    {formatWeatherDate(weatherData.dt, "|")}
                  </p>
                </div>

                <div className="mt-6 md:mt-0 flex flex-col items-end">
                  <span
                    className="material-symbols-outlined text-[80px] text-[#89ceff] weather-glow"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {checkWeatherIcon(weatherData.weather[0].icon)}
                  </span>

                  <p className="text-xl font-semibold text-[#89ceff] mt-2">
                    {weatherData.weather[0].description}
                  </p>
                </div>
              </div>

              <div className="relative z-10 flex flex-col md:flex-row items-end justify-between mt-16">
                <div className="flex items-baseline gap-2">
                  <span className="text-7xl md:text-8xl font-bold leading-none text-white">
                    {weatherData.main.temp}
                  </span>

                  <span className="text-3xl font-semibold text-[#bec8d2] mb-1">
                    F
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-6 w-full md:w-auto mt-8 md:mt-0">
                  <Suspense fallback="Loading...">
                    <WeatherElements weatherData={weatherData} />
                  </Suspense>
                </div>
              </div>
            </div>
          </section>

          {/* Sidebar Metrics (Bento Secondary) */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            {/* Air Quality Card */}
            <div className="glass-card rounded-3xl p-6 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-geist text-[#88929b] uppercase flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">air</span>
                  Air Quality
                </span>

                <span className="px-2 py-1 bg-[#00cbe6]/20 text-[#2fd9f4] text-xs font-medium rounded-full">
                  {getAqiLabel(airQualityData?.list[0]?.main.aqi)[0] ||
                    "Unknown"}
                </span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-semibold text-[#dae2fd]">
                  {airQualityData?.list[0]?.components?.pm2_5 || 18}
                </span>

                <span className="text-sm font-geist text-[#88929b]">PM2.5</span>
              </div>

              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#5de6ff] rounded-full shadow-[0_0_8px_rgba(93,230,255,0.5)]"
                  style={{ width: "18px" }}
                ></div>
              </div>
            </div>

            {/* Sun & Moon Card */}
            <SunMoonCard sunrise={weatherData.sys.sunrise} sunset={weatherData.sys.sunset} />
          </aside>
        </div>

        {/* Hourly Forecast Horizontal Scroll */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-[#dae2fd] px-1">
            Hourly Forecast
          </h2>

          <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
            <HourlyForcasts lat={lat.toString()} lon={lon.toString()} />
          </div>
        </section>
        {/* 7-Day Forecast (Card List) */}
        <section className="glass-card rounded-3xl p-10 flex flex-col gap-6 min-w-0 max-w-full">
          <h2 className="text-xl font-semibold text-[#dae2fd]">
            7-Day Forecast
          </h2>

          <div className="flex flex-col gap-1">
            <DailyForcasts lat={lat.toString()} lon={lon.toString()} />
          </div>
        </section>
      </main>
    </>
  );
}
