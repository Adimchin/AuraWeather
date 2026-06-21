export function checkWeatherIcon(icon: string): string {
  switch (icon) {
    case "01d":
      return "wb_sunny";
    case "01n":
      return "nights_stay";
    case "02d":
      return "partly_cloudy_day";
    case "02n":
      return "partly_cloudy_night";
    case "03d":
    case "03n":
      return "cloud";
    case "04d":
    case "04n":
      return "cloudy";
    case "09d":
    case "09n":
      return "rainy";
    case "10d":
    case "10n":
      return "rainy";
    case "11d":
    case "11n":
      return "thunderstorm";
    case "13d":
    case "13n":
      return "ac_unit";
    case "50d":
    case "50n":
      return "foggy";
    default:
      return "";
  }
}