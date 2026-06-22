const API_KEY = process.env.OPENWEATHER_API_KEY;

export async function getWeatherByCity(city: string) {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );
  const weatherData = await res.json();
  if (!res.ok) {
    return {
      error: weatherData.message || "An error occurred while fetching weather data.",
    };
  }

  return weatherData;
}