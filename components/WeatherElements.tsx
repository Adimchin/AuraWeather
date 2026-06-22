import type { WeatherData } from "../types/weather.ts";

export function WeatherElements({ weatherData }: { weatherData: WeatherData }) {
  const {
    main: { feels_like, humidity },
    wind,
    visibility
  } = weatherData;

  const weatherElementsData = [
    {
      label: "Feels Like",
      value: `${Math.round(feels_like)}°F`,
    },
    {
      label: "Humidity",
      value: `${humidity}%`,
    },
      {
        label: "Wind",
        value: `${wind.speed} mph`,
      },
      {
        label: "Visibility",
        value: `${visibility / 1000} km`,
      }
  ];

  return (
    weatherElementsData.map((weatherElementData) => (
      <div className="flex flex-col" key={weatherElementData.label}>
        <span className="text-xs font-geist text-[#88929b] uppercase tracking-wider">
          {weatherElementData.label}
        </span>

        <span className="text-xl font-semibold text-[#dae2fd]">
          {weatherElementData.value}
        </span>
      </div>
    ))
  );
}
