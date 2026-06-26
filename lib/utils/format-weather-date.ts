import { connection } from "next/server";

export async function formatWeatherDate(timestamp: number, divider: string) {
  await connection();
  const date = new Date(timestamp * 1000); // convert seconds → milliseconds

  const dayName = date.toLocaleDateString("en-US", {
    weekday: "long",
  });

  const day = date.getDate();

  const month = date.toLocaleDateString("en-US", {
    month: "long",
  });

  const time = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return `${dayName}, ${day} ${month} ${divider} ${time}`;
}