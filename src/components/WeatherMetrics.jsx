import {
  formatCityTime,
  formatWindSpeed,
  getDaylightInfo,
} from '../utils/weather.js';

function WeatherMetrics({ weather, units }) {
  const wind = formatWindSpeed(weather.wind?.speed, units);
  const sunrise = formatCityTime(weather.sys?.sunrise, weather.timezone);
  const sunset = formatCityTime(weather.sys?.sunset, weather.timezone);
  const daylight = getDaylightInfo(
    weather.dt,
    weather.sys?.sunrise,
    weather.sys?.sunset
  );
  const visibilityKm =
    typeof weather.visibility === 'number'
      ? `${(weather.visibility / 1000).toFixed(1)} km`
      : 'N/A';

  return (
    <section className="metrics-grid" aria-label="Weather details">
      <article className="metric-card">
        <span className="metric-label">Humidity</span>
        <p className="metric-value">{weather.main.humidity}%</p>
        <p className="metric-note">
          Relative air moisture &middot; Clouds {weather.clouds?.all ?? 0}%
        </p>
      </article>

      <article className="metric-card">
        <span className="metric-label">Wind Speed</span>
        <p className="metric-value">{wind.primary}</p>
        <p className="metric-note">
          {wind.secondary}
          {typeof weather.wind?.deg === 'number'
            ? ` · ${weather.wind.deg}° direction`
            : ''}
        </p>
      </article>

      <article className="metric-card">
        <span className="metric-label">Pressure &amp; Visibility</span>
        <p className="metric-value">{weather.main.pressure} hPa</p>
        <p className="metric-note">Visibility: {visibilityKm}</p>
      </article>

      <article className="metric-card sun-card">
        <div className="sun-card-header">
          <span className="metric-label">Sunrise &amp; Sunset</span>
          <span className="sun-note">City local time</span>
        </div>

        <div className="sun-times">
          <div>
            <span className="sun-tag">Sunrise</span>
            <p className="sun-value">{sunrise}</p>
          </div>
          <div className="sun-right">
            <span className="sun-tag">Sunset</span>
            <p className="sun-value">{sunset}</p>
          </div>
        </div>

        {daylight.available && (
          <div
            className="daylight-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={daylight.percent}
            aria-label="Daylight elapsed"
          >
            <div
              className="daylight-fill"
              style={{ width: `${daylight.percent}%` }}
            />
          </div>
        )}
        <p className="metric-note">{daylight.label}</p>
      </article>
    </section>
  );
}

export default WeatherMetrics;
