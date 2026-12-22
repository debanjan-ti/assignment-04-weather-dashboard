function SearchBar({
  cityInput,
  onCityInputChange,
  onSubmit,
  units,
  onUnitsChange,
  theme,
  onToggleTheme,
  quickCities,
  activeCity,
  onSelectQuickCity,
  loading,
}) {
  return (
    <header className="dashboard-header">
      <div className="header-top">
        <div className="brand">
          <div className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
              <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.9" />
              <path
                d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div>
            <h1>Weather Dashboard</h1>
            <p className="brand-sub">Powered by OpenWeatherMap API</p>
          </div>
        </div>

        <div className="header-controls">
          <div className="segmented-control" role="group" aria-label="Temperature unit">
            <button
              type="button"
              className={units === 'metric' ? 'seg-btn active' : 'seg-btn'}
              aria-pressed={units === 'metric'}
              onClick={() => onUnitsChange('metric')}
            >
              &deg;C
            </button>
            <button
              type="button"
              className={units === 'imperial' ? 'seg-btn active' : 'seg-btn'}
              aria-pressed={units === 'imperial'}
              onClick={() => onUnitsChange('imperial')}
            >
              &deg;F
            </button>
          </div>

          <button
            type="button"
            className="theme-btn"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            onClick={onToggleTheme}
          >
            {theme === 'light' ? (
              <>
                <span aria-hidden="true">&#9790;</span> Dark
              </>
            ) : (
              <>
                <span aria-hidden="true">&#9788;</span> Light
              </>
            )}
          </button>
        </div>
      </div>

      <form className="search-form" onSubmit={onSubmit}>
        <label htmlFor="city-search-input" className="sr-only">
          Search by city name
        </label>
        <input
          id="city-search-input"
          type="text"
          placeholder="Search city (e.g., Kolkata, Delhi, London, Tokyo)..."
          value={cityInput}
          onChange={(event) => onCityInputChange(event.target.value)}
        />
        <button type="submit" className="btn-search" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      <div
        className="quick-cities"
        role="group"
        aria-label="Quick city shortcuts"
      >
        <span className="quick-label">Quick select:</span>
        {quickCities.map((city) => {
          const isActive = activeCity.toLowerCase() === city.toLowerCase();
          return (
            <button
              key={city}
              type="button"
              aria-pressed={isActive}
              className={isActive ? 'city-chip active' : 'city-chip'}
              onClick={() => onSelectQuickCity(city)}
              disabled={loading}
            >
              {city}
            </button>
          );
        })}
      </div>
    </header>
  );
}

export default SearchBar;
