const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_API_URL = 'https://api.open-meteo.com/v1/forecast';

/**
 * Searches cities worldwide via the Open-Meteo Geocoding API.
 * @param {string} query - City name query string.
 * @param {AbortSignal} [signal] - Optional abort signal to cancel stale requests.
 * @returns {Promise<Array>} Normalized list of matching locations.
 */
export async function searchCities(query, signal) {
  const trimmed = query.trim();
  if (trimmed.length < 2) {
    return [];
  }

  const params = new URLSearchParams({
    name: trimmed,
    count: '7',
    language: 'en',
    format: 'json',
  });

  const response = await fetch(`${GEOCODING_API_URL}?${params.toString()}`, { signal });

  if (!response.ok) {
    throw new Error(`Unable to search locations (HTTP ${response.status}).`);
  }

  const data = await response.json();

  if (!data.results || !Array.isArray(data.results)) {
    return [];
  }

  return data.results.map((item) => ({
    id: item.id,
    name: item.name,
    country: item.country || '',
    countryCode: item.country_code || '',
    admin1: item.admin1 || '',
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: item.timezone || 'auto',
  }));
}

/**
 * Fetches current, 24-hour hourly, and 7-day daily weather from Open-Meteo.
 * Always requests temperatures in Celsius and wind speed in km/h so unit toggling
 * is instantaneous without extra network calls.
 *
 * @param {number} latitude
 * @param {number} longitude
 * @param {AbortSignal} [signal]
 * @returns {Promise<Object>} Structured weather data.
 */
export async function fetchWeatherForecast(latitude, longitude, signal) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'pressure_msl',
      'wind_speed_10m',
      'wind_direction_10m',
    ].join(','),
    hourly: [
      'temperature_2m',
      'precipitation_probability',
      'weather_code',
      'visibility',
      'uv_index',
      'is_day',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'sunrise',
      'sunset',
      'uv_index_max',
      'precipitation_probability_max',
    ].join(','),
    timezone: 'auto',
    forecast_days: '7',
  });

  const response = await fetch(`${FORECAST_API_URL}?${params.toString()}`, { signal });

  if (!response.ok) {
    throw new Error(`Unable to fetch weather forecast (HTTP ${response.status}).`);
  }

  const data = await response.json();

  if (!data.current || !data.hourly || !data.daily) {
    throw new Error('Weather data returned in an unexpected format.');
  }

  return normalizeWeatherData(data);
}

/**
 * Normalizes raw Open-Meteo response into UI-ready structures.
 */
function normalizeWeatherData(data) {
  const { current, hourly, daily, timezone, timezone_abbreviation, latitude, longitude } = data;

  // Match the city's current hour prefix (e.g. "2026-12-13T17") in hourly.time
  const currentHourPrefix = typeof current.time === 'string' ? current.time.slice(0, 13) : '';
  let startIndex = hourly.time.findIndex((t) => t.startsWith(currentHourPrefix));
  if (startIndex < 0) {
    startIndex = 0;
  }

  const next24Hours = hourly.time.slice(startIndex, startIndex + 24).map((time, offset) => {
    const idx = startIndex + offset;
    return {
      time,
      temperature: hourly.temperature_2m?.[idx] ?? null,
      precipitationProbability: hourly.precipitation_probability?.[idx] ?? 0,
      weatherCode: hourly.weather_code?.[idx] ?? current.weather_code,
      isDay: hourly.is_day?.[idx] ?? current.is_day,
      isNow: offset === 0,
    };
  });

  const currentVisibility =
    Array.isArray(hourly.visibility) && hourly.visibility[startIndex] != null
      ? hourly.visibility[startIndex]
      : null;

  const currentUvIndex =
    Array.isArray(hourly.uv_index) && hourly.uv_index[startIndex] != null
      ? hourly.uv_index[startIndex]
      : daily.uv_index_max?.[0] ?? null;

  const weekly = daily.time.slice(0, 7).map((date, idx) => ({
    date,
    weatherCode: daily.weather_code?.[idx] ?? 0,
    tempMax: daily.temperature_2m_max?.[idx] ?? 0,
    tempMin: daily.temperature_2m_min?.[idx] ?? 0,
    precipitationProbability: daily.precipitation_probability_max?.[idx] ?? 0,
    sunrise: daily.sunrise?.[idx] ?? null,
    sunset: daily.sunset?.[idx] ?? null,
    uvIndexMax: daily.uv_index_max?.[idx] ?? null,
    isToday: idx === 0,
  }));

  return {
    meta: {
      latitude,
      longitude,
      timezone: timezone || 'UTC',
      timezoneAbbreviation: timezone_abbreviation || '',
      localTime: current.time,
    },
    current: {
      time: current.time,
      temperature: current.temperature_2m,
      apparentTemperature: current.apparent_temperature,
      humidity: current.relative_humidity_2m,
      precipitation: current.precipitation,
      pressure: current.pressure_msl,
      windSpeed: current.wind_speed_10m,
      windDirection: current.wind_direction_10m,
      weatherCode: current.weather_code,
      isDay: current.is_day === 1,
      uvIndex: currentUvIndex,
      uvIndexMax: daily.uv_index_max?.[0] ?? null,
      visibility: currentVisibility,
      sunrise: daily.sunrise?.[0] ?? null,
      sunset: daily.sunset?.[0] ?? null,
    },
    hourly: next24Hours,
    daily: weekly,
  };
}
