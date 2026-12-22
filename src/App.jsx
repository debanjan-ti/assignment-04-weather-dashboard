import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar.jsx';
import WeatherCard from './components/WeatherCard.jsx';
import WeatherMetrics from './components/WeatherMetrics.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import ErrorBanner from './components/ErrorBanner.jsx';
import { fetchCityWeather } from './utils/weather.js';

const QUICK_CITIES = [
  'Kolkata',
  'Delhi',
  'Mumbai',
  'Bengaluru',
  'London',
  'Tokyo',
];

const SESSION_KEY_STORAGE = 'owm_session_api_key';
const THEME_STORAGE = 'weather_dashboard_theme';

function App() {
  const [cityInput, setCityInput] = useState('Kolkata');
  const [activeCity, setActiveCity] = useState('Kolkata');
  const [units, setUnits] = useState('metric');
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE) || 'light';
    } catch {
      return 'light';
    }
  });
  const [sessionApiKey, setSessionApiKey] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY_STORAGE) || '';
    } catch {
      return '';
    }
  });
  const [weatherState, setWeatherState] = useState(null);
  const [searchWarning, setSearchWarning] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  const envApiKey = import.meta.env.VITE_OWM_API_KEY || '';
  const activeApiKey = sessionApiKey || envApiKey;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchCityWeather({
          city: activeCity,
          units,
          apiKey: activeApiKey,
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        setWeatherState({ data, units });
      } catch (err) {
        if (err.name === 'AbortError' || controller.signal.aborted) return;
        setWeatherState(null);
        setError({
          code: err.code || 'API_ERROR',
          message: err.message || 'Unable to load weather data.',
        });
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadWeather();
    return () => controller.abort();
  }, [activeCity, units, activeApiKey, reloadTick]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = cityInput.trim();
    if (!trimmed) {
      setSearchWarning('Please enter a city name to search.');
      return;
    }
    setSearchWarning('');
    if (trimmed.toLowerCase() === activeCity.toLowerCase()) {
      setReloadTick((tick) => tick + 1);
    } else {
      setActiveCity(trimmed);
    }
  };

  const handleSelectQuickCity = (city) => {
    setCityInput(city);
    setSearchWarning('');
    if (city.toLowerCase() === activeCity.toLowerCase()) {
      setReloadTick((tick) => tick + 1);
    } else {
      setActiveCity(city);
    }
  };

  const handleSaveApiKey = (newKey) => {
    setSessionApiKey(newKey);
    try {
      sessionStorage.setItem(SESSION_KEY_STORAGE, newKey);
    } catch {
      // ignore storage errors
    }
    setReloadTick((tick) => tick + 1);
  };

  const handleClearSessionKey = () => {
    setSessionApiKey('');
    try {
      sessionStorage.removeItem(SESSION_KEY_STORAGE);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="weather-app">
      <div className="container">
        <SearchBar
          cityInput={cityInput}
          onCityInputChange={(value) => {
            setCityInput(value);
            if (searchWarning) setSearchWarning('');
          }}
          onSubmit={handleSearchSubmit}
          units={units}
          onUnitsChange={(nextUnits) => {
            if (nextUnits !== units) {
              setLoading(true);
              setUnits(nextUnits);
            }
          }}
          theme={theme}
          onToggleTheme={() =>
            setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
          }
          quickCities={QUICK_CITIES}
          activeCity={activeCity}
          onSelectQuickCity={handleSelectQuickCity}
          loading={loading}
        />

        {searchWarning && (
          <p className="search-warning" role="alert">
            {searchWarning}
          </p>
        )}

        <main className="dashboard-main">
          {loading && <LoadingSpinner city={activeCity} />}

          {!loading && error && (
            <ErrorBanner
              error={error}
              onRetry={() => setReloadTick((tick) => tick + 1)}
              onSaveApiKey={handleSaveApiKey}
              hasSessionKey={Boolean(sessionApiKey)}
              onClearSessionKey={handleClearSessionKey}
            />
          )}

          {!loading && !error && weatherState && (
            <>
              <WeatherCard
                weather={weatherState.data}
                units={weatherState.units}
              />
              <WeatherMetrics
                weather={weatherState.data}
                units={weatherState.units}
              />
            </>
          )}
        </main>

        <footer className="dashboard-footer">
          <p>
            Default city: <strong>Kolkata</strong> &middot; Units:{' '}
            <strong>{units === 'metric' ? 'Celsius (°C)' : 'Fahrenheit (°F)'}</strong>{' '}
            &middot; Data source: OpenWeatherMap Current Weather API
            {sessionApiKey && (
              <>
                {' · '}
                <button
                  type="button"
                  className="footer-clear-key"
                  onClick={handleClearSessionKey}
                >
                  Clear session key
                </button>
              </>
            )}
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
