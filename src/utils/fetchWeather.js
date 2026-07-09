import { getUnitLabels } from "./units.js";

export async function fetchWeatherFromApi(cityName, units, signal) {
  const targetCity = cityName?.trim();
  if (!targetCity) {
    throw new Error("City name is required.");
  }

  const unitLabels = getUnitLabels(units);

  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(targetCity)}&count=1`,
    { signal },
  );

  if (!geoRes.ok) {
    throw new Error("Unable to reach the location service.");
  }

  const geoData = await geoRes.json();

  if (!geoData.results || geoData.results.length === 0) {
    const notFoundError = new Error(
      `We couldn't find "${targetCity}". Please try searching by a city, state, or country name.`,
    );
    notFoundError.code = "NOT_FOUND";
    throw notFoundError;
  }

  const { latitude, longitude, name, country } = geoData.results[0];

  const weatherRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?` +
      `latitude=${latitude}&longitude=${longitude}` +
      `&timezone=auto` +
      `&forecast_days=7` +
      `&temperature_unit=${unitLabels.temperatureUnit}` +
      `&windspeed_unit=${unitLabels.windspeedUnit}` +
      `&precipitation_unit=${unitLabels.precipitationUnit}` +
      `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,precipitation` +
      `&hourly=temperature_2m,precipitation_probability` +
      `&daily=temperature_2m_max,temperature_2m_min`,
    { signal },
  );

  if (!weatherRes.ok) {
    throw new Error("The weather service is temporarily unavailable.");
  }

  const forecastData = await weatherRes.json();

  return {
    ...forecastData,
    city: name,
    country,
  };
}
