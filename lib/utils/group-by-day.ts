import type { ForecastEntry} from "@/types/weather";

export function groupByDay(
  forecasts: ForecastEntry[]
) {
  const groups = Object.groupBy(
    forecasts,
    (forecast) => forecast.dt_txt.split(" ")[0]
  );

  return Object.entries(groups).map(([date, entries]) => {
    const dayEntries = entries!;

    const minTemp = Math.min(
      ...dayEntries.map((entry) => entry.main.temp_min)
    );

    const maxTemp = Math.max(
      ...dayEntries.map((entry) => entry.main.temp_max)
    );

    const maxPop = Math.max(
      ...dayEntries.map((entry) => entry.pop)
    );

    const representative =
      dayEntries.find((entry) =>
        entry.dt_txt.includes("12:00:00")
      ) ?? dayEntries[0];
const isToday =
  new Date().toDateString() ===
  new Date(date).toDateString();

return {
  day: isToday
    ? "Today"
    : new Date(date).toLocaleDateString("en-US", {
        weekday: "long",
      }),
  minTemp,
      maxTemp,
      pop: maxPop,
      condition: representative.weather[0].main,
      icon: representative.weather[0].icon,
    };
  });
}