export function getUnitLabels(units = "metric") {
  const metric = units === "metric";

  return {
    temp: metric ? "°C" : "°F",
    speed: metric ? "km/h" : "mph",
    precipitation: metric ? "mm" : "in",
    temperatureUnit: metric ? "celsius" : "fahrenheit",
    windspeedUnit: metric ? "kmh" : "mph",
    precipitationUnit: metric ? "mm" : "inch",
  };
}
