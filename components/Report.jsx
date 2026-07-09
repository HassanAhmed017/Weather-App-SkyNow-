import { useState } from "react";
import "../styles/report.css";
import { getWeatherIcon } from "../src/utils/getWeatherIcon.js";
import { getUnitLabels } from "../src/utils/units.js";
import Square from "./Square";
import Rectangle from "./Rectangle";

const Report = ({ weatherData, error, units = "metric" }) => {
  const [selectedDay, setSelectedDay] = useState(0);
  const { temp: tempUnit, speed: speedUnit, precipitation: precipUnit } = getUnitLabels(units);

  if (!weatherData) {
    return null;
  }

  const currentTemp = weatherData.current?.temperature_2m;
  const feelsLike = weatherData.current?.apparent_temperature;
  const humidity = weatherData.current?.relative_humidity_2m;
  const wind = weatherData.current?.wind_speed_10m;
  const currentIcon = getWeatherIcon(currentTemp, units);

  const allHourlyData = weatherData.hourly
    ? weatherData.hourly.time.map((time, index) => ({
        time: new Date(time),
        timeStr: new Date(time).toLocaleTimeString("en", {
          hour: "numeric",
          minute: undefined,
          hour12: true,
        }),
        temperature: weatherData.hourly.temperature_2m[index],
        precipitation: weatherData.hourly.precipitation_probability[index],
      }))
    : [];

  const dailyForecastData = weatherData.daily
    ? weatherData.daily.time.map((date, index) => ({
        date: new Date(date),
        day: new Date(date).toLocaleDateString("en", { weekday: "short" }),
        max: weatherData.daily.temperature_2m_max[index],
        min: weatherData.daily.temperature_2m_min[index],
      }))
    : [];

  const selectedDate = dailyForecastData[selectedDay]?.date;
  const hourlyData = selectedDate
    ? allHourlyData.filter((hour) => {
        const hourDate = new Date(
          hour.time.getFullYear(),
          hour.time.getMonth(),
          hour.time.getDate(),
        );
        const selDate = new Date(
          selectedDate.getFullYear(),
          selectedDate.getMonth(),
          selectedDate.getDate(),
        );
        return hourDate.getTime() === selDate.getTime();
      })
    : [];

  return (
    <>
      <div className="report-grid">
        <div className="gridItems1">
          <div className="today">
            <div>
              <h1 className="type-city">
                {weatherData.city || "City"}, {weatherData.country || "Country"}
              </h1>
              <p className="type-date">
                {new Date().toLocaleDateString("en", { weekday: "long", month: "short", day: "numeric" })}
              </p>
            </div>

            <div className="today-temp-row">
              <img
                src={currentIcon}
                alt="Current weather"
              />
              <h1 className="type-display">{Math.round(currentTemp ?? 0)}°</h1>
            </div>
          </div>

          <div className="stats-row">
            <Square statment="Feels Like" number={`${Math.round(feelsLike ?? 0)}°`} />
            <Square statment="Humidity" number={`${humidity ?? 0}%`} />
            <Square statment="Wind" number={`${wind ?? 0} ${speedUnit}`} />
            <Square statment="Precipitation" number={`${weatherData.current?.precipitation ?? 0} ${precipUnit}`} />
          </div>

          <div className="daily-forecast-section">
            <h3 className="section-heading">Daily Forecast</h3>
            <div className="forecast-row">
              {dailyForecastData.map((day, index) => (
                <Rectangle
                  key={index}
                  statment={day.day}
                  max={`${Math.round(day.max)}°`}
                  min={`${Math.round(day.min)}°`}
                  icon={getWeatherIcon((day.max + day.min) / 2, units)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="HourlyForecast">
          <div className="hourly-header">
            <h3 className="section-heading">Hourly Forecast</h3>
            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(Number(e.target.value))}
              className="day-dropdown"
            >
              {dailyForecastData.map((day, index) => (
                <option key={index} value={index}>
                  {day.date.toLocaleDateString("en", { weekday: "short", month: "short", day: "numeric" })}
                </option>
              ))}
            </select>
          </div>
          {error ? (
            <p>{error}</p>
          ) : (
            <div className="hourly-grid">
              {hourlyData.map((hour, index) => (
                <div key={index} className="hourly-item">
                  <img
                    src={getWeatherIcon(hour.temperature, units)}
                    alt="weather"
                    className="hourly-icon"
                  />
                  <p className="hourly-time">{hour.timeStr}</p>
                  <p className="hourly-temp">{Math.round(hour.temperature)}{tempUnit}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Report;
