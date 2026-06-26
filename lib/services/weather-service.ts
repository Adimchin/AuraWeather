const API_KEY = process.env.OPENWEATHER_API_KEY;

export async function getWeatherByCity(city: string) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
    );
    
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(
        errorData.message ||
          "An error occurred while fetching weather data."
      );
    }

    const weatherData = await res.json();
  
    return weatherData;
  }
  catch (error) {
    throw new Error(
      error instanceof Error
        ? error.message
        : "An unknown error occurred while fetching weather data."
    );
  }
}

export async function getAirQuality(lat: string, lon: string) {
 try{
   const res = await fetch(
    `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`,
  );

  const airQualtyData = await res.json();

  if (!res.ok) {
    throw new Error(
        airQualtyData.message ||
        "An error occurred while fetching air quality data.",
    )
  }

  return airQualtyData;
} catch (error) {
  throw new Error(
    error instanceof Error
      ? error.message
      : "An unknown error occurred while fetching air quality data."
  );
}
}

export async function getHourlyForecasts(lat: string, lon: string) {

 try{
   const res = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}`,
  );

  const hourlyForecastsData = await res.json();

  if (!res.ok) {
    throw new Error(
        hourlyForecastsData.message ||
        "An error occurred while fetching hourly forecasts data.",
    )
  }

  return hourlyForecastsData;
} catch (error) {
  throw new Error(
    error instanceof Error
      ? error.message
      : "An unknown error occurred while fetching hourly forecasts data."
  );
}
}

export async function getDailyForecasts(lat: string, lon: string) {

 try{
   const res = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}`,
  );

  const dailyForecastsData = await res.json();

  if (!res.ok) {
    throw new Error(
        dailyForecastsData.message ||
        "An error occurred while fetching daily forecasts data.",
    )
  }

  return dailyForecastsData;
} catch (error) {
  throw new Error(
    error instanceof Error
      ? error.message
      : "An unknown error occurred while fetching daily forecasts data."
  );
}
}
