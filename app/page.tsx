export default async function HomePage() {


  return (
    <>
      {/* TOP NAV */}

      <main className="max-w-7xl mx-auto px-6 py-10 flex flex-col gap-10">
        {/* Search Section */}
        <section className="w-full flex flex-col md:flex-row gap-4 items-center">
          <div className="relative w-full max-w-xl group">
            <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-[#88929b] group-focus-within:text-[#89ceff] transition-colors">
              location_on
            </span>

            <input
              className="w-full pl-16 pr-6 py-4 glass-card rounded-xl border-white/10 focus:border-[#89ceff] focus:ring-1 focus:ring-[#89ceff] outline-none text-[#dae2fd] placeholder:text-[#88929b] transition-all"
              placeholder="Search for a city..."
              type="text"
            />
          </div>

          <button className="w-full md:w-auto px-10 py-4 bg-[#0ea5e9] text-[#003751] font-semibold text-xl rounded-xl hover:brightness-110 active:scale-95 transition-all shadow-[0_4px_20px_rgba(14,165,233,0.3)]">
            Search Weather
          </button>
        </section>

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

                    <h1 className="text-3xl md:text-7xl font-bold text-[#dae2fd]">
                      San Francisco
                    </h1>
                  </div>

                  <p className="text-lg text-[#bec8d2]">
                    Monday, 12 June | 10:30 AM
                  </p>
                </div>

                <div className="mt-6 md:mt-0 flex flex-col items-end">
                  <span
                    className="material-symbols-outlined text-[80px] text-[#89ceff] weather-glow"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    partly_cloudy_day
                  </span>

                  <p className="text-xl font-semibold text-[#89ceff] mt-2">
                    Partly Cloudy
                  </p>
                </div>
              </div>

              <div className="relative z-10 flex flex-col md:flex-row items-end justify-between mt-16">
                <div className="flex items-baseline gap-2">
                  <span className="text-7xl md:text-8xl font-bold leading-none text-white">
                    72°
                  </span>

                  <span className="text-3xl font-semibold text-[#bec8d2] mb-1">
                    F
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-6 w-full md:w-auto mt-8 md:mt-0">
                  <div className="flex flex-col">
                    <span className="text-xs font-geist text-[#88929b] uppercase tracking-wider">
                      Feels Like
                    </span>

                    <span className="text-xl font-semibold text-[#dae2fd]">
                      68°F
                    </span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-xs font-geist text-[#88929b] uppercase tracking-wider">
                      Humidity
                    </span>

                    <span className="text-xl font-semibold text-[#dae2fd]">
                      42%
                    </span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-xs font-geist text-[#88929b] uppercase tracking-wider">
                      Wind
                    </span>

                    <span className="text-xl font-semibold text-[#dae2fd]">
                      12 mph
                    </span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-xs font-geist text-[#88929b] uppercase tracking-wider">
                      Visibility
                    </span>

                    <span className="text-xl font-semibold text-[#dae2fd]">
                      10 mi
                    </span>
                  </div>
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
                  Good
                </span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-semibold text-[#dae2fd]">
                  18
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
            <div className="glass-card rounded-3xl p-6 flex flex-col gap-4 grow justify-center relative overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-10"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCo-tNB6V2HLfUy7-U31jbuoxUHb7n7tV0BZOFufdTHjKT9kLoEdbGmOfchmu2eS457doAnIf6O-7lwSS9z8xMUGVg4H-muWDgiSBQ7KHXOpDvhCDqbjiHP562_dopK7kP0Nm_pc3cNbQPbeXLNwLpWUCejgbwbBfjUK7B3EpvKenMWNZ_0p5GkzOMGOZ54NEzWrp8a5-jSv_OD1W_2dckxOf1S8wMyOl4q97Gb43Ey-o9K_uM8UeQPXzUUT_iQYGimuwF4V4voU8c')",
                }}
              />

              <div className="relative z-10 flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-[#89ceff] text-3xl">
                    wb_sunny
                  </span>

                  <div>
                    <span className="text-xs font-geist text-[#88929b] uppercase block">
                      Sunrise
                    </span>

                    <span className="text-xl font-semibold text-[#dae2fd]">
                      05:48 AM
                    </span>
                  </div>
                </div>

                <div className="border-t border-white/5 w-full"></div>

                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-[#8d90ff] text-3xl">
                    bedtime
                  </span>

                  <div>
                    <span className="text-xs font-geist text-[#88929b] uppercase block">
                      Sunset
                    </span>

                    <span className="text-xl font-semibold text-[#dae2fd]">
                      08:32 PM
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Hourly Forecast Horizontal Scroll */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-[#dae2fd] px-1">
            Hourly Forecast
          </h2>

          <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
            {/* Forecast Item */}
            <div className="flex-shrink-0 w-28 glass-card rounded-2xl p-4 flex flex-col items-center gap-2 border-[#89ceff]/20 bg-[#0ea5e9]/10">
              <span className="text-xs font-medium text-[#dae2fd]">Now</span>

              <span
                className="material-symbols-outlined text-[#89ceff]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                partly_cloudy_day
              </span>

              <span className="text-xl font-semibold text-[#dae2fd]">72°</span>
            </div>

            {/* Other Items */}
            <div className="flex-shrink-0 w-28 glass-card rounded-2xl p-4 flex flex-col items-center gap-2 hover:bg-white/5 transition-all">
              <span className="text-xs font-medium text-[#88929b]">1 PM</span>
              <span className="material-symbols-outlined text-[#89ceff]">
                wb_sunny
              </span>
              <span className="text-xl font-semibold text-[#dae2fd]">74°</span>
            </div>

            <div className="flex-shrink-0 w-28 glass-card rounded-2xl p-4 flex flex-col items-center gap-2 hover:bg-white/5 transition-all">
              <span className="text-xs font-medium text-[#88929b]">2 PM</span>
              <span className="material-symbols-outlined text-[#89ceff]">
                wb_sunny
              </span>
              <span className="text-xl font-semibold text-[#dae2fd]">75°</span>
            </div>

            <div className="flex-shrink-0 w-28 glass-card rounded-2xl p-4 flex flex-col items-center gap-2 hover:bg-white/5 transition-all">
              <span className="text-xs font-medium text-[#88929b]">3 PM</span>

              <span
                className="material-symbols-outlined text-[#89ceff]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                partly_cloudy_day
              </span>

              <span className="text-xl font-semibold text-[#dae2fd]">74°</span>
            </div>

            <div className="flex-shrink-0 w-28 glass-card rounded-2xl p-4 flex flex-col items-center gap-2 hover:bg-white/5 transition-all">
              <span className="text-xs font-medium text-[#88929b]">4 PM</span>

              <span
                className="material-symbols-outlined text-[#89ceff]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                cloud
              </span>

              <span className="text-xl font-semibold text-[#dae2fd]">72°</span>
            </div>

            <div className="flex-shrink-0 w-28 glass-card rounded-2xl p-4 flex flex-col items-center gap-2 hover:bg-white/5 transition-all">
              <span className="text-xs font-medium text-[#88929b]">5 PM</span>
              <span className="material-symbols-outlined text-[#89ceff]">
                rainy
              </span>
              <span className="text-xl font-semibold text-[#dae2fd]">69°</span>
            </div>

            <div className="flex-shrink-0 w-28 glass-card rounded-2xl p-4 flex flex-col items-center gap-2 hover:bg-white/5 transition-all">
              <span className="text-xs font-medium text-[#88929b]">6 PM</span>
              <span className="material-symbols-outlined text-[#89ceff]">
                rainy
              </span>
              <span className="text-xl font-semibold text-[#dae2fd]">67°</span>
            </div>
          </div>
        </section>
        {/* 7-Day Forecast (Card List) */}
        <section className="glass-card rounded-3xl p-10 flex flex-col gap-6">
          <h2 className="text-xl font-semibold text-[#dae2fd]">
            7-Day Forecast
          </h2>

          <div className="flex flex-col gap-1">
            {/* Day Row */}
            <div className="flex items-center justify-between p-4 hover:bg-white/5 rounded-xl transition-all cursor-pointer">
              <span className="w-24 text-[#dae2fd] text-base">Tuesday</span>

              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-[#89ceff]">
                  wb_sunny
                </span>
                <span className="text-sm font-medium text-[#88929b]">
                  Sunny
                </span>
              </div>

              <div className="flex items-center gap-6">
                <span className="text-[#dae2fd] font-semibold text-xl">
                  76°
                </span>
                <span className="text-[#88929b] text-base w-8">62°</span>
              </div>
            </div>

            <div className="h-px bg-white/5 w-full"></div>

            {/* Day Row */}
            <div className="flex items-center justify-between p-4 hover:bg-white/5 rounded-xl transition-all cursor-pointer">
              <span className="w-24 text-[#dae2fd] text-base">Wednesday</span>

              <div className="flex items-center gap-4">
                <span
                  className="material-symbols-outlined text-[#89ceff]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  partly_cloudy_day
                </span>

                <span className="text-sm font-medium text-[#88929b]">
                  P. Cloudy
                </span>
              </div>

              <div className="flex items-center gap-6">
                <span className="text-[#dae2fd] font-semibold text-xl">
                  72°
                </span>
                <span className="text-[#88929b] text-base w-8">58°</span>
              </div>
            </div>

            <div className="h-px bg-white/5 w-full"></div>

            {/* Day Row */}
            <div className="flex items-center justify-between p-4 hover:bg-white/5 rounded-xl transition-all cursor-pointer">
              <span className="w-24 text-[#dae2fd] text-base">Thursday</span>

              <div className="flex items-center gap-4">
                <span
                  className="material-symbols-outlined text-[#89ceff]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  cloud
                </span>

                <span className="text-sm font-medium text-[#88929b]">
                  Cloudy
                </span>
              </div>

              <div className="flex items-center gap-6">
                <span className="text-[#dae2fd] font-semibold text-xl">
                  68°
                </span>
                <span className="text-[#88929b] text-base w-8">55°</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
