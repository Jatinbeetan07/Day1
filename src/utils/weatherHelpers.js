/**
 * Maps WMO Weather Interpretation Codes (WW) to human-readable labels,
 * icon identifiers, and visual weather themes.
 */
const WMO_CODE_MAP = {
  0: { label: 'Clear Sky', icon: 'clear', theme: 'clear' },
  1: { label: 'Mainly Clear', icon: 'partly-cloudy', theme: 'clear' },
  2: { label: 'Partly Cloudy', icon: 'partly-cloudy', theme: 'cloudy' },
  3: { label: 'Overcast', icon: 'cloudy', theme: 'cloudy' },
  45: { label: 'Fog', icon: 'fog', theme: 'fog' },
  48: { label: 'Rime Fog', icon: 'fog', theme: 'fog' },
  51: { label: 'Light Drizzle', icon: 'drizzle', theme: 'rain' },
  53: { label: 'Moderate Drizzle', icon: 'drizzle', theme: 'rain' },
  55: { label: 'Dense Drizzle', icon: 'drizzle', theme: 'rain' },
  56: { label: 'Freezing Drizzle', icon: 'sleet', theme: 'snow' },
  57: { label: 'Dense Freezing Drizzle', icon: 'sleet', theme: 'snow' },
  61: { label: 'Slight Rain', icon: 'rain', theme: 'rain' },
  63: { label: 'Moderate Rain', icon: 'rain', theme: 'rain' },
  65: { label: 'Heavy Rain', icon: 'heavy-rain', theme: 'rain' },
  66: { label: 'Freezing Rain', icon: 'sleet', theme: 'snow' },
  67: { label: 'Heavy Freezing Rain', icon: 'sleet', theme: 'snow' },
  71: { label: 'Light Snow', icon: 'snow', theme: 'snow' },
  73: { label: 'Moderate Snow', icon: 'snow', theme: 'snow' },
  75: { label: 'Heavy Snow', icon: 'snow', theme: 'snow' },
  77: { label: 'Snow Grains', icon: 'snow', theme: 'snow' },
  80: { label: 'Light Showers', icon: 'rain', theme: 'rain' },
  81: { label: 'Moderate Showers', icon: 'rain', theme: 'rain' },
  82: { label: 'Violent Showers', icon: 'heavy-rain', theme: 'rain' },
  85: { label: 'Light Snow Showers', icon: 'snow', theme: 'snow' },
  86: { label: 'Heavy Snow Showers', icon: 'snow', theme: 'snow' },
  95: { label: 'Thunderstorm', icon: 'thunder', theme: 'storm' },
  96: { label: 'Thunderstorm & Hail', icon: 'thunder', theme: 'storm' },
  99: { label: 'Severe Thunderstorm', icon: 'thunder', theme: 'storm' },
};

export function getWeatherInfo(code) {
  return WMO_CODE_MAP[code] || { label: 'Unknown', icon: 'cloudy', theme: 'cloudy' };
}

/**
 * Returns weather-aware gradient classes for light & dark mode + day/night.
 */
export function getBackgroundGradient(weatherCode, isDay = true) {
  const { theme } = getWeatherInfo(weatherCode);

  if (!isDay) {
    switch (theme) {
      case 'storm':
        return 'from-slate-300 via-indigo-200 to-slate-200 dark:from-slate-950 dark:via-indigo-950 dark:to-black';
      case 'rain':
        return 'from-slate-200 via-sky-200 to-indigo-100 dark:from-slate-950 dark:via-slate-900 dark:to-sky-950';
      case 'snow':
        return 'from-slate-200 via-indigo-100 to-sky-100 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950';
      default:
        return 'from-indigo-200 via-slate-200 to-sky-100 dark:from-slate-950 dark:via-indigo-950 dark:to-slate-950';
    }
  }

  switch (theme) {
    case 'clear':
      return 'from-sky-100 via-blue-100 to-amber-50 dark:from-slate-950 dark:via-sky-950 dark:to-slate-900';
    case 'cloudy':
    case 'fog':
      return 'from-slate-200 via-sky-100 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800';
    case 'rain':
      return 'from-slate-300 via-sky-200 to-indigo-100 dark:from-slate-950 dark:via-sky-950 dark:to-slate-900';
    case 'snow':
      return 'from-sky-50 via-slate-100 to-indigo-100 dark:from-slate-950 dark:via-slate-900 dark:to-sky-950';
    case 'storm':
      return 'from-slate-400 via-indigo-200 to-slate-300 dark:from-slate-950 dark:via-indigo-950 dark:to-slate-900';
    default:
      return 'from-sky-100 via-indigo-50 to-blue-100 dark:from-slate-950 dark:via-slate-900 dark:to-sky-950';
  }
}

/**
 * Converts Celsius temperature to target unit ('C' or 'F').
 */
export function convertTemp(celsius, unit = 'C') {
  if (celsius == null || Number.isNaN(celsius)) return null;
  if (unit === 'F') {
    return (celsius * 9) / 5 + 32;
  }
  return celsius;
}

export function formatTemp(celsius, unit = 'C', includeUnit = false) {
  const val = convertTemp(celsius, unit);
  if (val == null) return '--';
  const rounded = Math.round(val);
  return includeUnit ? `${rounded}°${unit}` : `${rounded}°`;
}

/**
 * Converts wind azimuth in degrees to 16-point compass cardinal label.
 */
export function getWindDirection(degrees) {
  if (degrees == null || Number.isNaN(degrees)) return { label: '--', full: 'Unavailable' };
  const directions = [
    { short: 'N', full: 'North' },
    { short: 'NNE', full: 'North-Northeast' },
    { short: 'NE', full: 'Northeast' },
    { short: 'ENE', full: 'East-Northeast' },
    { short: 'E', full: 'East' },
    { short: 'ESE', full: 'East-Southeast' },
    { short: 'SE', full: 'Southeast' },
    { short: 'SSE', full: 'South-Southeast' },
    { short: 'S', full: 'South' },
    { short: 'SSW', full: 'South-Southwest' },
    { short: 'SW', full: 'Southwest' },
    { short: 'WSW', full: 'West-Southwest' },
    { short: 'W', full: 'West' },
    { short: 'WNW', full: 'West-Northwest' },
    { short: 'NW', full: 'Northwest' },
    { short: 'NNW', full: 'North-Northwest' },
  ];
  const index = Math.round((((degrees % 360) + 360) % 360) / 22.5) % 16;
  return {
    label: directions[index].short,
    full: directions[index].full,
  };
}

/**
 * Categorizes UV Index severity and provides guidance.
 */
export function getUvInfo(uv) {
  if (uv == null || Number.isNaN(uv)) {
    return { level: 'Unavailable', color: 'text-slate-400', barColor: 'bg-slate-400', advice: 'No UV data' };
  }
  if (uv < 3) {
    return { level: 'Low', color: 'text-emerald-600 dark:text-emerald-400', barColor: 'bg-emerald-500', advice: 'Minimal sun protection needed' };
  }
  if (uv < 6) {
    return { level: 'Moderate', color: 'text-amber-600 dark:text-amber-400', barColor: 'bg-amber-500', advice: 'Wear sunglasses & SPF 30+' };
  }
  if (uv < 8) {
    return { level: 'High', color: 'text-orange-600 dark:text-orange-400', barColor: 'bg-orange-500', advice: 'Seek shade around midday' };
  }
  if (uv < 11) {
    return { level: 'Very High', color: 'text-rose-600 dark:text-rose-400', barColor: 'bg-rose-500', advice: 'Extra sun protection required' };
  }
  return { level: 'Extreme', color: 'text-purple-600 dark:text-purple-400', barColor: 'bg-purple-500', advice: 'Avoid direct sun exposure' };
}

/**
 * Formats visibility from meters to km with a clear status label.
 */
export function formatVisibility(meters) {
  if (meters == null || Number.isNaN(meters)) {
    return { value: 'N/A', label: 'Unavailable' };
  }
  const km = meters / 1000;
  const formatted = km >= 10 ? `${Math.round(km)} km` : `${km.toFixed(1)} km`;

  let label = 'Clear';
  if (km < 1) label = 'Very Poor';
  else if (km < 4) label = 'Poor';
  else if (km < 10) label = 'Moderate';
  else if (km >= 20) label = 'Crystal Clear';

  return { value: formatted, label };
}

/**
 * Formats an Open-Meteo local ISO timestamp ("2026-12-13T17:30") to "5:30 PM".
 */
export function formatClockTime(isoString) {
  if (!isoString || !isoString.includes('T')) return '--:--';
  const [, timePart] = isoString.split('T');
  const [hourStr, minStr] = timePart.split(':');
  const hour24 = parseInt(hourStr, 10);
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${minStr} ${period}`;
}

/**
 * Formats an Open-Meteo hourly timestamp ("2026-12-13T17:00") to "5 PM".
 */
export function formatHourLabel(isoString) {
  if (!isoString || !isoString.includes('T')) return '--';
  const [, timePart] = isoString.split('T');
  const hour24 = parseInt(timePart.split(':')[0], 10);
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12} ${period}`;
}

/**
 * Formats an Open-Meteo date string ("2026-12-13") without UTC offset drift.
 */
export function formatDayDate(dateString, isToday = false) {
  if (!dateString) return { dayName: '--', shortDate: '--' };
  const [year, month, day] = dateString.split('-').map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day));

  const dayName = isToday
    ? 'Today'
    : utcDate.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' });

  const shortDate = utcDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });

  return { dayName, shortDate };
}

/**
 * Computes daylight progress percentage between sunrise and sunset (0-100).
 */
export function getDaylightProgress(currentIso, sunriseIso, sunsetIso) {
  if (!currentIso || !sunriseIso || !sunsetIso) return 50;
  const toMinutes = (iso) => {
    const [, t] = iso.split('T');
    if (!t) return 0;
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  };
  const now = toMinutes(currentIso);
  const rise = toMinutes(sunriseIso);
  const set = toMinutes(sunsetIso);
  if (set <= rise) return 50;
  const ratio = ((now - rise) / (set - rise)) * 100;
  return Math.max(0, Math.min(100, Math.round(ratio)));
}
