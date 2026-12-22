import {
  formatCityDate,
  formatCityTime,
  getWeatherIconUrl,
} from '../utils/weather.js';

function WeatherCard({ weather, units }) {
  const condition = weather.weather?.[0];
  const tempUnit = units === 'imperial' ? '°F' : '°C';
  const localTime = formatCityTime(weather.dt, weather.timezone);
  const localDate = formatCityDate(weather.dt, weather.timezone);

  return (
    <section className="hero-weather-card" aria-label="Current weather overview">
      <div className="hero-weather-top">
        <div>
          <p className="location-label">
            {weather.name}
            {weather.sys?.country ? `, ${weather.sys.country}` : ''}
          </p>
          <p className="location-time">
            {localDate} &middot; {localTime} local time
          </p>
        </div>

        {condition?.icon && (
          <div className="weather-icon-wrap">
            <img
              src={getWeatherIconUrl(condition.icon)}
              alt={condition.description || 'Weather condition icon'}
              width="86"
              height="86"
            />
          </div>
        )}
      </div>

      <div className="hero-temp-row">
        <span className="hero-temp">
          {Math.round(weather.main.temp)}
          <span className="hero-temp-unit">{tempUnit}</span>
        </span>
        <div className="hero-condition">
          <p className="condition-title">
            {condition?.description || 'Current Conditions'}
          </p>
          <p className="condition-meta">
            Feels like {Math.round(weather.main.feels_like)}
            {tempUnit} &middot; Low {Math.round(weather.main.temp_min)}
            {tempUnit} / High {Math.round(weather.main.temp_max)}
            {tempUnit}
          </p>
        </div>
      </div>
    </section>
  );
}

export default WeatherCard;
