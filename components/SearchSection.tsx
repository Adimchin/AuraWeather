"use client";
import { redirect } from "next/dist/client/components/navigation";
import { useState } from "react";

export function SearchSection() {
  const [city, setCity] = useState("");
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setCity(e.target.value);
  };

  const searchCityWeather = () => {
    redirect(`/?city=${city}`);
  }

  return (
    <section className="w-full flex flex-col md:flex-row gap-4 items-center">
      <div className="relative w-full max-w-xl group">
        <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-[#88929b] group-focus-within:text-[#89ceff] transition-colors">
          location_on
        </span>

        <input
          className="w-full pl-16 pr-6 py-4  rounded-xl border-[#89ceff] ring-1 ring-[#89ceff] outline-none text-[#dae2fd] placeholder:text-[#88929b] transition-all"
          placeholder="Search for a city..."
          type="text"
          value={city}
          onChange={handleInputChange}
        />
      </div>

      <button className="w-full md:w-auto px-10 py-4 bg-[#0ea5e9] text-[#003751] font-semibold text-xl rounded-xl hover:brightness-110 active:scale-95 transition-all shadow-[0_4px_20px_rgba(14,165,233,0.3)]" onClick={searchCityWeather}>
        Search Weather
      </button>
    </section>
  );
}
