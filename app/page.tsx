export default function HomePage() {
  return (
<>
<header className="w-full top-0 sticky bg-surface/10 dark:bg-surface/10 backdrop-blur-md border-b border-white/10 shadow-[0_20px_40px_-15px_rgba(14,165,233,0.3)] z-50">
<nav className="flex justify-between items-center px-gutter py-xs w-full max-w-7xl mx-auto">
<div className="flex items-center gap-base">
<span className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed-dim">AuraWeather</span>
</div>
{/* Desktop Navigation */}
<div className="hidden md:flex items-center gap-md">
<a className="text-primary dark:text-primary-fixed-dim font-bold font-label-md text-label-md transition-all duration-300" href="#">Forecast</a>
<a className="text-on-surface-variant dark:text-on-surface-variant font-label-md text-label-md hover:bg-white/5 transition-all duration-300 px-xs py-base rounded-lg" href="#">Radar</a>
<a className="text-on-surface-variant dark:text-on-surface-variant font-label-md text-label-md hover:bg-white/5 transition-all duration-300 px-xs py-base rounded-lg" href="#">Air Quality</a>
</div>
<div className="flex items-center gap-sm">
<button className="material-symbols-outlined text-primary dark:text-primary-fixed-dim p-base rounded-full hover:bg-white/5 active:scale-95 transition-all duration-300">refresh</button>
</div>
</nav>
</header>
<main className="max-w-7xl mx-auto px-gutter py-lg flex flex-col gap-lg">
{/* Search Section */}
<section className="w-full flex flex-col md:flex-row gap-sm items-center">
<div className="relative w-full max-w-xl group">
<span className="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">location_on</span>
<input className="w-full pl-xl pr-md py-sm glass-card rounded-xl border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-on-surface placeholder:text-outline transition-all" placeholder="Search for a city..." type="text"/>
</div>
<button className="w-full md:w-auto px-lg py-sm bg-primary-container text-on-primary-container font-headline-md text-headline-md rounded-xl hover:brightness-110 active:scale-95 transition-all shadow-[0_4px_20px_rgba(14,165,233,0.3)]">
                Search Weather
            </button>
</section>
{/* Main Content Area: Bento-style Grid */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
{/* Primary Weather Card (Prominent) */}
<section className="lg:col-span-8 flex flex-col">
<div className="glass-card rounded-3xl p-lg relative overflow-hidden flex flex-col justify-between min-h-[480px] shadow-[0_30px_60px_-15px_rgba(14,165,233,0.2)]">
{/* Background Atmospheric Shader */}

<div className="relative z-10 flex flex-col md:flex-row justify-between items-start">
<div>
<div className="flex items-center gap-xs mb-xs">
<span className="material-symbols-outlined text-primary">near_me</span>
<h1 className="font-headline-lg text-headline-lg md:text-display text-on-surface">San Francisco</h1>
</div>
<p className="font-body-lg text-body-lg text-on-surface-variant">Monday, 12 June | 10:30 AM</p>
</div>
<div className="mt-md md:mt-0 flex flex-col items-end">
<span className="material-symbols-outlined text-[80px] text-primary weather-glow" style={{fontVariationSettings: "'FILL' 1"}}>partly_cloudy_day</span>
<p className="font-headline-md text-headline-md text-primary mt-xs">Partly Cloudy</p>
</div>
</div>
<div className="relative z-10 flex flex-col md:flex-row items-end justify-between mt-xl">
<div className="flex items-baseline gap-xs">
<span className="font-display text-display leading-none text-white">72°</span>
<span className="font-headline-lg text-headline-lg text-on-surface-variant mb-base">F</span>
</div>
<div className="grid grid-cols-2 gap-md w-full md:w-auto mt-lg md:mt-0">
<div className="flex flex-col">
<span className="text-label-sm font-label-sm text-outline uppercase tracking-wider">Feels Like</span>
<span className="text-headline-md font-headline-md text-on-surface">68°F</span>
</div>
<div className="flex flex-col">
<span className="text-label-sm font-label-sm text-outline uppercase tracking-wider">Humidity</span>
<span className="text-headline-md font-headline-md text-on-surface">42%</span>
</div>
<div className="flex flex-col">
<span className="text-label-sm font-label-sm text-outline uppercase tracking-wider">Wind</span>
<span className="text-headline-md font-headline-md text-on-surface">12 mph</span>
</div>
<div className="flex flex-col">
<span className="text-label-sm font-label-sm text-outline uppercase tracking-wider">Visibility</span>
<span className="text-headline-md font-headline-md text-on-surface">10 mi</span>
</div>
</div>
</div>
</div>
</section>
{/* Sidebar Metrics (Bento Secondary) */}
<aside className="lg:col-span-4 flex flex-col gap-gutter">
{/* Air Quality Card */}
<div className="glass-card rounded-3xl p-md flex flex-col gap-sm">
<div className="flex justify-between items-center">
<span className="text-label-sm font-label-sm text-outline uppercase flex items-center gap-xs">
<span className="material-symbols-outlined text-sm">air</span> Air Quality
                        </span>
<span className="px-xs py-1 bg-secondary-container/20 text-secondary-fixed-dim text-label-sm font-label-sm rounded-full">Good</span>
</div>
<div className="flex items-baseline gap-xs">
<span className="font-headline-lg text-headline-lg text-on-surface">18</span>
<span className="text-label-md font-label-md text-outline">PM2.5</span>
</div>
<div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
<div className="h-full bg-secondary w-1/5 rounded-full shadow-[0_0_8px_rgba(93,230,255,0.5)]"></div>
</div>
</div>
{/* Sun & Moon Card */}
<div className="glass-card rounded-3xl p-md flex flex-col gap-sm grow justify-center relative overflow-hidden">
<div className="absolute inset-0 bg-cover bg-center opacity-10" data-alt="A cinematic, high-resolution photo of a serene horizon at twilight with soft pastel clouds. The lighting is ethereal and atmospheric, blending deep navy and soft lavender hues to create a professional, premium SaaS aesthetic for a weather application sidebar." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCo-tNB6V2HLfUy7-U31jbuoxUHb7n7tV0BZOFufdTHjKT9kLoEdbGmOfchmu2eS457doAnIf6O-7lwSS9z8xMUGVg4H-muWDgiSBQ7KHXOpDvhCDqbjiHP562_dopK7kP0Nm_pc3cNbQPbeXLNwLpWUCejgbwbBfjUK7B3EpvKenMWNZ_0p5GkzOMGOZ54NEzWrp8a5-jSv_OD1W_2dckxOf1S8wMyOl4q97Gb43Ey-o9K_uM8UeQPXzUUT_iQYGimuwF4V4voU8c')"}}></div>
<div className="relative z-10 flex flex-col gap-md">
<div className="flex items-center gap-md">
<span className="material-symbols-outlined text-primary text-headline-lg">wb_sunny</span>
<div>
<span className="text-label-sm font-label-sm text-outline uppercase block">Sunrise</span>
<span className="text-headline-md font-headline-md text-on-surface">05:48 AM</span>
</div>
</div>
<div className="border-t border-white/5 w-full"></div>
<div className="flex items-center gap-md">
<span className="material-symbols-outlined text-tertiary-container text-headline-lg">bedtime</span>
<div>
<span className="text-label-sm font-label-sm text-outline uppercase block">Sunset</span>
<span className="text-headline-md font-headline-md text-on-surface">08:32 PM</span>
</div>
</div>
</div>
</div>
</aside>
</div>
{/* Hourly Forecast Horizontal Scroll */}
<section className="flex flex-col gap-sm">
<h2 className="font-headline-md text-headline-md text-on-surface px-base">Hourly Forecast</h2>
<div className="flex gap-md overflow-x-auto pb-sm no-scrollbar">
{/* Forecast Item Loop */}
<div className="flex-shrink-0 w-28 glass-card rounded-2xl p-sm flex flex-col items-center gap-xs border-primary/20 bg-primary-container/10">
<span className="text-label-sm font-label-sm text-on-surface">Now</span>
<span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>partly_cloudy_day</span>
<span className="text-headline-md font-headline-md text-on-surface">72°</span>
</div>
{/* Other Items */}
<div className="flex-shrink-0 w-28 glass-card rounded-2xl p-sm flex flex-col items-center gap-xs hover:bg-white/5 transition-all">
<span className="text-label-sm font-label-sm text-outline">1 PM</span>
<span className="material-symbols-outlined text-primary">wb_sunny</span>
<span className="text-headline-md font-headline-md text-on-surface">74°</span>
</div>
<div className="flex-shrink-0 w-28 glass-card rounded-2xl p-sm flex flex-col items-center gap-xs hover:bg-white/5 transition-all">
<span className="text-label-sm font-label-sm text-outline">2 PM</span>
<span className="material-symbols-outlined text-primary">wb_sunny</span>
<span className="text-headline-md font-headline-md text-on-surface">75°</span>
</div>
<div className="flex-shrink-0 w-28 glass-card rounded-2xl p-sm flex flex-col items-center gap-xs hover:bg-white/5 transition-all">
<span className="text-label-sm font-label-sm text-outline">3 PM</span>
<span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>partly_cloudy_day</span>
<span className="text-headline-md font-headline-md text-on-surface">74°</span>
</div>
<div className="flex-shrink-0 w-28 glass-card rounded-2xl p-sm flex flex-col items-center gap-xs hover:bg-white/5 transition-all">
<span className="text-label-sm font-label-sm text-outline">4 PM</span>
<span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>cloud</span>
<span className="text-headline-md font-headline-md text-on-surface">72°</span>
</div>
<div className="flex-shrink-0 w-28 glass-card rounded-2xl p-sm flex flex-col items-center gap-xs hover:bg-white/5 transition-all">
<span className="text-label-sm font-label-sm text-outline">5 PM</span>
<span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>rainy</span>
<span className="text-headline-md font-headline-md text-on-surface">69°</span>
</div>
<div className="flex-shrink-0 w-28 glass-card rounded-2xl p-sm flex flex-col items-center gap-xs hover:bg-white/5 transition-all">
<span className="text-label-sm font-label-sm text-outline">6 PM</span>
<span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>rainy</span>
<span className="text-headline-md font-headline-md text-on-surface">67°</span>
</div>
</div>
</section>
{/* 7-Day Forecast (Card List) */}
<section className="glass-card rounded-3xl p-lg flex flex-col gap-md">
<h2 className="font-headline-md text-headline-md text-on-surface">7-Day Forecast</h2>
<div className="flex flex-col gap-base">
{/* Day Row */}
<div className="flex items-center justify-between p-sm hover:bg-white/5 rounded-xl transition-all cursor-pointer">
<span className="w-24 text-on-surface font-body-md">Tuesday</span>
<div className="flex items-center gap-sm">
<span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>wb_sunny</span>
<span className="text-label-md font-label-md text-outline">Sunny</span>
</div>
<div className="flex items-center gap-md">
<span className="text-on-surface font-headline-md">76°</span>
<span className="text-outline font-body-md w-8">62°</span>
</div>
</div>
<div className="h-px bg-white/5 w-full"></div>
{/* Day Row */}
<div className="flex items-center justify-between p-sm hover:bg-white/5 rounded-xl transition-all cursor-pointer">
<span className="w-24 text-on-surface font-body-md">Wednesday</span>
<div className="flex items-center gap-sm">
<span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>partly_cloudy_day</span>
<span className="text-label-md font-label-md text-outline">P. Cloudy</span>
</div>
<div className="flex items-center gap-md">
<span className="text-on-surface font-headline-md">72°</span>
<span className="text-outline font-body-md w-8">58°</span>
</div>
</div>
<div className="h-px bg-white/5 w-full"></div>
{/* Day Row */}
<div className="flex items-center justify-between p-sm hover:bg-white/5 rounded-xl transition-all cursor-pointer">
<span className="w-24 text-on-surface font-body-md">Thursday</span>
<div className="flex items-center gap-sm">
<span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>cloud</span>
<span className="text-label-md font-label-md text-outline">Cloudy</span>
</div>
<div className="flex items-center gap-md">
<span className="text-on-surface font-headline-md">68°</span>
<span className="text-outline font-body-md w-8">55°</span>
</div>
</div>
</div>
</section>
</main>
{/* BottomNavBar (Mobile Only) */}
<footer className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 bg-surface/10 dark:bg-surface/10 backdrop-blur-md border-t border-white/10 shadow-[0_-10px_30px_-5px_rgba(14,165,233,0.2)]">
<button className="flex flex-col items-center justify-center bg-primary-container/20 text-primary dark:text-primary-fixed-dim rounded-xl px-4 py-1 active:scale-90 transition-transform">
<span className="material-symbols-outlined">calendar_month</span>
<span className="font-label-sm text-label-sm">Forecast</span>
</button>
<button className="flex flex-col items-center justify-center text-on-surface-variant dark:text-on-surface-variant px-4 py-1 hover:text-primary transition-colors active:scale-90 transition-transform">
<span className="material-symbols-outlined">radar</span>
<span className="font-label-sm text-label-sm">Radar</span>
</button>
<button className="flex flex-col items-center justify-center text-on-surface-variant dark:text-on-surface-variant px-4 py-1 hover:text-primary transition-colors active:scale-90 transition-transform">
<span className="material-symbols-outlined">air</span>
<span className="font-label-sm text-label-sm">AQI</span>
</button>
<button className="flex flex-col items-center justify-center text-on-surface-variant dark:text-on-surface-variant px-4 py-1 hover:text-primary transition-colors active:scale-90 transition-transform">
<span className="material-symbols-outlined">settings</span>
<span className="font-label-sm text-label-sm">Settings</span>
</button>
</footer>
</>
  );
}
