export function getAqiLabel(aqi: number) {
  const map = {
    1: ["Good", "Air is clean and safe"],
    2: ["Fair", "Acceptable air quality"],
    3: ["Moderate", "Some sensitivity possible"],
    4: ["Poor", "Unhealthy for sensitive groups"],
    5: ["Very Poor", "Health risk for everyone"],
  } as const;

  return map[aqi as keyof typeof map] ?? ["Unknown", "Invalid AQI"];
}