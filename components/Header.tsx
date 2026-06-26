'use client';

import {redirect, useSearchParams} from 'next/navigation';
import Link from 'next/link';
export function Header() {
  const searchParams = useSearchParams();
  const city = searchParams.get('city') || 'Aba';

  return (
    <header className="w-full top-0 sticky bg-[#0b1326]/10 backdrop-blur-md border-b border-white/10 shadow-[0_20px_40px_-15px_rgba(14,165,233,0.3)] z-50">
  <nav className="flex justify-between items-center px-6 py-2 w-full max-w-7xl mx-auto">
    <div className="flex items-center gap-1">
      <span className="text-xl font-bold text-[#89ceff]">AuraWeather</span>
    </div>

    {/* Desktop Navigation */}
    <div className="hidden md:flex items-center gap-6">
      <Link
        className="text-[#89ceff] font-bold font-geist text-sm transition-all duration-300"
        href={`/?city=${city}`}
      >
        Forecast
      </Link>

      <Link
        className="text-[#bec8d2] font-geist text-sm hover:bg-white/5 transition-all duration-300 px-2 py-1 rounded-lg"
        href={`/air-quality?city=${city}`}
      >
        Air Quality
      </Link>
    </div>

    <div className="flex items-center gap-4">
      <button 
      className="material-symbols-outlined text-[#89ceff] p-1 rounded-full hover:bg-white/5 active:scale-95 transition-all duration-300"
      onClick={() => redirect(`/?city=${city}`)}
      >
        refresh
      </button>
    </div>
  </nav>
</header>
  );
}
