import sunny from "../assets/icon-sunny.webp";
import partlyCloudy from "../assets/icon-partly-cloudy.webp";
import overcast from "../assets/icon-overcast.webp";
import drizzle from "../assets/icon-drizzle.webp";
import rain from "../assets/icon-rain.webp";
import fog from "../assets/icon-fog.webp";
import snow from "../assets/icon-snow.webp";
import storm from "../assets/icon-storm.webp";

const celsiusRanges = [
  { max: -10, icon: storm },
  { max: -1, icon: snow },
  { max: 4, icon: fog },
  { max: 9, icon: rain },
  { max: 14, icon: drizzle },
  { max: 19, icon: overcast },
  { max: 25, icon: partlyCloudy },
  { max: Infinity, icon: sunny },
];

const fahrenheitRanges = [
  { max: 14, icon: storm },
  { max: 30, icon: snow },
  { max: 39, icon: fog },
  { max: 49, icon: rain },
  { max: 58, icon: drizzle },
  { max: 67, icon: overcast },
  { max: 77, icon: partlyCloudy },
  { max: Infinity, icon: sunny },
];

export const weatherIcons = {
  sunny,
  partlyCloudy,
  overcast,
  drizzle,
  rain,
  fog,
  snow,
  storm,
};

export const getWeatherIcon = (temperature, units = "metric") => {
  if (temperature == null || Number.isNaN(temperature)) {
    return sunny;
  }

  const ranges = units === "imperial" ? fahrenheitRanges : celsiusRanges;

  return ranges.find(({ max }) => temperature <= max)?.icon ?? sunny;
};
