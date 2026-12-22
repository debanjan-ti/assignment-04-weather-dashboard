const API_BASE = 'https://api.openweathermap.org/data/2.5/weather';

export async function fetchCityWeather({ city, units, apiKey, signal }) {
  const trimmedKey = (apiKey || '').trim();
  if (!trimmedKey || trimmedKey === 'your_openweathermap_api_key_here') {
    const error = new Error(
      'OpenWeatherMap API key is not configured yet. Add VITE_OWM_API_KEY in .env or enter your key below.'
    );
    error.code = 'MISSING_KEY';
    throw error;
  }

  const trimmedCity = (city || '').trim();
  if (!trimmedCity) {
    const error = new Error('Please enter a city name to search.');
    error.code = 'EMPTY_CITY';
    throw error;
  }

  const url = `${API_BASE}?q=${encodeURIComponent(
    trimmedCity
  )}&units=${encodeURIComponent(units)}&appid=${encodeURIComponent(trimmedKey)}`;

  let response;
  try {
    response = await fetch(url, { signal });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    const error = new Error(
      'Unable to reach OpenWeatherMap. Check your internet connection and try again.'
    );
    error.code = 'NETWORK_ERROR';
    throw error;
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    if (response.status === 401) {
      const error = new Error(
        'Invalid or inactive OpenWeatherMap API key (HTTP 401). Note that newly created keys can take a few minutes to activate.'
      );
      error.code = 'INVALID_KEY';
      throw error;
    }
    if (response.status === 404) {
      const error = new Error(
        `City "${trimmedCity}" was not found. Check the spelling and try again.`
      );
      error.code = 'NOT_FOUND';
      throw error;
    }
    if (response.status === 429) {
      const error = new Error(
        'OpenWeatherMap API rate limit reached (HTTP 429). Please wait a moment and retry.'
      );
      error.code = 'RATE_LIMIT';
      throw error;
    }
    const error = new Error(
      data?.message
        ? `API error: ${data.message}`
        : `Failed to fetch weather data (HTTP ${response.status}).`
    );
    error.code = 'API_ERROR';
    throw error;
  }

  if (!data || typeof data !== 'object' || !data.main || !data.sys || !data.wind) {
    const error = new Error(
      'Received an unexpected response from the weather service. Please try again.'
    );
    error.code = 'API_ERROR';
    throw error;
  }

  return data;
}

export function formatCityTime(unixSeconds, timezoneOffsetSeconds) {
  if (!Number.isFinite(unixSeconds) || unixSeconds <= 0) {
    return '—';
  }
  const offset = Number.isFinite(timezoneOffsetSeconds) ? timezoneOffsetSeconds : 0;
  const shiftedMs = (unixSeconds + offset) * 1000;
  const date = new Date(shiftedMs);
  const hours = date.getUTCHours();
  const minutes = date.getUTCMinutes();
  const period = hours >= 12 ? 'PM' : 'AM';
  const hour12 = hours % 12 || 12;
  return `${hour12}:${String(minutes).padStart(2, '0')} ${period}`;
}

export function formatCityDate(unixSeconds, timezoneOffsetSeconds) {
  if (!Number.isFinite(unixSeconds) || unixSeconds <= 0) {
    return '—';
  }
  const offset = Number.isFinite(timezoneOffsetSeconds) ? timezoneOffsetSeconds : 0;
  const shiftedMs = (unixSeconds + offset) * 1000;
  const date = new Date(shiftedMs);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  return `${days[date.getUTCDay()]}, ${date.getUTCDate()} ${
    months[date.getUTCMonth()]
  }`;
}

export function getDaylightInfo(dt, sunrise, sunset) {
  if (
    !Number.isFinite(sunrise) ||
    !Number.isFinite(sunset) ||
    sunrise <= 0 ||
    sunset <= 0 ||
    sunset <= sunrise
  ) {
    return { available: false, percent: 0, label: 'Daylight data unavailable (polar region)' };
  }
  if (!Number.isFinite(dt)) {
    return { available: true, percent: 0, label: 'Daylight progress unavailable' };
  }
  if (dt < sunrise) {
    return { available: true, percent: 0, label: 'Before sunrise' };
  }
  if (dt > sunset) {
    return { available: true, percent: 100, label: 'After sunset (nighttime)' };
  }
  const percent = Math.round(((dt - sunrise) / (sunset - sunrise)) * 100);
  return { available: true, percent, label: `Daylight elapsed: ${percent}%` };
}

export function getWeatherIconUrl(iconCode) {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

export function formatWindSpeed(speed, units) {
  if (!Number.isFinite(speed)) {
    return { primary: '—', secondary: 'Unavailable' };
  }
  if (units === 'imperial') {
    const kmh = speed * 1.60934;
    return { primary: `${speed.toFixed(1)} mph`, secondary: `${kmh.toFixed(1)} km/h` };
  }
  const kmh = speed * 3.6;
  return {
    primary: `${speed.toFixed(1)} m/s`,
    secondary: `${kmh.toFixed(1)} km/h`,
  };
}
