export default async function AirQualityPage({searchParams}: {searchParams: Promise<{city?: string}>}) {
  

  return (
    <>
      {/* Desktop Navigation */}
      {/* Main Content */}
      <main className="pt-32 pb-16 px-8 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* AQI Summary Card (Prominent) */}
        <section className="lg:col-span-5 space-y-6">
          <div className="glass-card rounded-xl p-10 relative overflow-hidden">
            <div className="relative z-10 flex flex-col items-center text-center">
              <span className="text-sm font-medium text-[#89ceff] uppercase tracking-widest mb-2">
                Live Air Quality
              </span>
              <h2 className="text-3xl font-semibold text-white mb-8">
                San Francisco, CA
              </h2>
              <div className="relative w-64 h-64 mb-6">
                {/* Progress Gauge */}
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    fill="none"
                    r="45"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="8"
                  ></circle>
                  <circle
                    cx="50"
                    cy="50"
                    fill="none"
                    r="45"
                    stroke="url(#aqi-grad)"
                    stroke-dasharray="282.7"
                    stroke-dashoffset="160"
                    stroke-linecap="round"
                    strokeWidth="8"
                  ></circle>
                  <defs>
                    <linearGradient
                      id="aqi-grad"
                      x1="0%"
                      x2="100%"
                      y1="0%"
                      y2="0%"
                    >
                      <stop offset="0%" style={{ stopColor: "#5de6ff" }}></stop>
                      <stop
                        offset="100%"
                        style={{ stopColor: "#89ceff" }}
                      ></stop>
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-7xl font-bold text-white">42</span>
                  <span className="text-xl font-semibold text-[#5de6ff] mt-[-10px]">
                    Good
                  </span>
                </div>
              </div>
              <p className="text-base text-[#bec8d2] max-w-xs">
                Air quality is considered satisfactory, and air pollution poses
                little or no risk.
              </p>
            </div>
          </div>
          {/* Health Recommendations */}
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-6 text-white">
              Health Guidance
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-4 p-4 rounded-lg bg-white/5 border border-white/5">
                <span className="material-symbols-outlined text-[#5de6ff]">
                  directions_run
                </span>
                <div>
                  <p className="font-bold text-white text-sm">
                    Outdoor Activities
                  </p>
                  <p className="text-xs text-[#bec8d2]">
                    Perfect for exercise and long walks.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-lg bg-white/5 border border-white/5">
                <span className="material-symbols-outlined text-[#5de6ff]">
                  window
                </span>
                <div>
                  <p className="font-bold text-white text-sm">Ventilation</p>
                  <p className="text-xs text-[#bec8d2]">
                    Keep windows open to circulate air.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-lg bg-white/5 border border-white/5">
                <span className="material-symbols-outlined text-[#5de6ff]">
                  child_care
                </span>
                <div>
                  <p className="font-bold text-white text-sm">
                    Sensitive Groups
                  </p>
                  <p className="text-xs text-[#bec8d2]">
                    No special precautions required.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-lg bg-white/5 border border-white/5">
                <span className="material-symbols-outlined text-[#5de6ff]">
                  masks
                </span>
                <div>
                  <p className="font-bold text-white text-sm">Mask Usage</p>
                  <p className="text-xs text-[#bec8d2]">
                    Not necessary for current levels.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Detailed Pollutants &amp; Forecast */}
        <section className="lg:col-span-7 space-y-6">
          {/* Pollutant Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* PM2.5 */}
            <div className="glass-card rounded-xl p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-[#bec8d2]">PM2.5</span>
                <span className="px-2 py-0.5 rounded-full bg-[#5de6ff]/10 text-[#5de6ff] text-[10px] uppercase font-bold">
                  Excellent
                </span>
              </div>
              <div>
                <p className="text-3xl font-semibold text-white">8.4</p>
                <p className="text-xs text-[#bec8d2]">μg/m³</p>
              </div>
              <div className="w-full bg-white/5 h-1 rounded-full mt-4 overflow-hidden">
                <div className="h-full bg-[#5de6ff] w-[15%]"></div>
              </div>
            </div>
            {/* PM10 */}
            <div className="glass-card rounded-xl p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-[#bec8d2]">PM10</span>
                <span className="px-2 py-0.5 rounded-full bg-[#5de6ff]/10 text-[#5de6ff] text-[10px] uppercase font-bold">
                  Excellent
                </span>
              </div>
              <div>
                <p className="text-3xl font-semibold text-white">12.1</p>
                <p className="text-xs text-[#bec8d2]">μg/m³</p>
              </div>
              <div className="w-full bg-white/5 h-1 rounded-full mt-4 overflow-hidden">
                <div className="h-full bg-[#5de6ff] w-[20%]"></div>
              </div>
            </div>
            {/* O3 */}
            <div className="glass-card rounded-xl p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-[#bec8d2]">
                  O3 (Ozone)
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#5de6ff]/10 text-[#5de6ff] text-[10px] uppercase font-bold">
                  Good
                </span>
              </div>
              <div>
                <p className="text-3xl font-semibold text-white">45.2</p>
                <p className="text-xs text-[#bec8d2]">μg/m³</p>
              </div>
              <div className="w-full bg-white/5 h-1 rounded-full mt-4 overflow-hidden">
                <div className="h-full bg-[#5de6ff] w-[35%]"></div>
              </div>
            </div>
            {/* NO2 */}
            <div className="glass-card rounded-xl p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-[#bec8d2]">NO2</span>
                <span className="px-2 py-0.5 rounded-full bg-[#5de6ff]/10 text-[#5de6ff] text-[10px] uppercase font-bold">
                  Excellent
                </span>
              </div>
              <div>
                <p className="text-3xl font-semibold text-white">4.8</p>
                <p className="text-xs text-[#bec8d2]">μg/m³</p>
              </div>
              <div className="w-full bg-white/5 h-1 rounded-full mt-4 overflow-hidden">
                <div className="h-full bg-[#5de6ff] w-[8%]"></div>
              </div>
            </div>
            {/* SO2 */}
            <div className="glass-card rounded-xl p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-[#bec8d2]">SO2</span>
                <span className="px-2 py-0.5 rounded-full bg-[#5de6ff]/10 text-[#5de6ff] text-[10px] uppercase font-bold">
                  Excellent
                </span>
              </div>
              <div>
                <p className="text-3xl font-semibold text-white">1.2</p>
                <p className="text-xs text-[#bec8d2]">μg/m³</p>
              </div>
              <div className="w-full bg-white/5 h-1 rounded-full mt-4 overflow-hidden">
                <div className="h-full bg-[#5de6ff] w-[5%]"></div>
              </div>
            </div>
            {/* CO */}
            <div className="glass-card rounded-xl p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-[#bec8d2]">CO</span>
                <span className="px-2 py-0.5 rounded-full bg-[#5de6ff]/10 text-[#5de6ff] text-[10px] uppercase font-bold">
                  Excellent
                </span>
              </div>
              <div>
                <p className="text-3xl font-semibold text-white">280</p>
                <p className="text-xs text-[#bec8d2]">μg/m³</p>
              </div>
              <div className="w-full bg-white/5 h-1 rounded-full mt-4 overflow-hidden">
                <div className="h-full bg-[#5de6ff] w-[12%]"></div>
              </div>
            </div>
          </div>
          {/* 24-Hour Forecast Chart */}
          <div className="glass-card rounded-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-white">
                24-Hour AQI Forecast
              </h3>
              <div className="flex gap-2">
                <span className="flex items-center gap-1 text-xs text-[#bec8d2]">
                  <span className="w-2 h-2 rounded-full bg-[#5de6ff]"></span>{" "}
                  AQI Level
                </span>
              </div>
            </div>
            <div className="relative h-64 w-full mt-8">
              {/* Simple SVG Chart Representation */}
              <svg
                className="w-full h-full"
                preserveAspectRatio="none"
                viewBox="0 0 1000 200"
              >
                <path
                  d="M0,150 Q100,140 200,160 T400,130 T600,110 T800,140 T1000,150"
                  fill="none"
                  stroke="#89ceff"
                  stroke-linecap="round"
                  strokeWidth="3"
                ></path>
                <path
                  d="M0,150 Q100,140 200,160 T400,130 T600,110 T800,140 T1000,150 L1000,200 L0,200 Z"
                  fill="url(#chart-fill)"
                ></path>
                <defs>
                  <linearGradient
                    id="chart-fill"
                    x1="0%"
                    x2="0%"
                    y1="0%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      style={{ stopColor: "rgba(137,206,255,0.2)" }}
                    ></stop>
                    <stop
                      offset="100%"
                      style={{ stopColor: "rgba(137,206,255,0)" }}
                    ></stop>
                  </linearGradient>
                </defs>
                {/* Grid Lines */}
                <line
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="1"
                  x1="0"
                  x2="1000"
                  y1="50"
                  y2="50"
                ></line>
                <line
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="1"
                  x1="0"
                  x2="1000"
                  y1="100"
                  y2="100"
                ></line>
              </svg>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
