import {
  Droplets,
  Wind,
  CloudRain,
  Gauge,
  MapPin,
  Sun,
  Moon,
  Thermometer,
} from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import {
  formatTemp,
  formatClockTime,
  formatDayDate,
  getWeatherInfo,
} from '../utils/weatherHelpers';

export default function CurrentWeather({ city, weather, unit }) {
  if (!weather) return null;

  const { current, daily, meta } = weather;
  const condition = getWeatherInfo(current.weatherCode);
  const today = daily?.[0];
  const dateStr = current.time?.split('T')[0];
  const { shortDate } = formatDayDate(dateStr, false);
  const localClock = formatClockTime(current.time);

  const metrics = [
    {
      label: 'Humidity',
      value: `${Math.round(current.humidity)}%`,
      icon: Droplets,
      accent: 'text-sky-500 dark:text-sky-400',
      sub: current.humidity > 75 ? 'Humid' : current.humidity < 35 ? 'Dry' : 'Comfortable',
    },
    {
      label: 'Wind Speed',
      value: `${Math.round(current.windSpeed)} km/h`,
      icon: Wind,
      accent: 'text-teal-500 dark:text-teal-400',
      sub: current.windSpeed > 30 ? 'Breezy' : current.windSpeed > 15 ? 'Moderate' : 'Calm',
    },
    {
      label: 'Precipitation',
      value: `${current.precipitation ?? 0} mm`,
      icon: CloudRain,
      accent: 'text-blue-500 dark:text-blue-400',
      sub: today ? `${today.precipitationProbability}% chance today` : 'Current hour',
    },
    {
      label: 'Pressure',
      value: `${Math.round(current.pressure)} hPa`,
      icon: Gauge,
      accent: 'text-indigo-500 dark:text-indigo-400',
      sub: current.pressure >= 1015 ? 'High pressure' : current.pressure <= 1005 ? 'Low pressure' : 'Normal',
    },
  ];

  return (
    <section
      aria-label="Current weather overview"
      className="glass-card animate-fade-slide-up rounded-3xl p-5 sm:p-8 transition-all duration-300"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Location, Condition & Large Temperature */}
        <div className="flex-1 space-y-5">
          {/* Location & Day/Night Badges */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <MapPin size={19} className="text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {city?.name}
                </h1>
                {city?.isCurrentLocation && (
                  <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs font-semibold text-sky-700 dark:bg-sky-400/20 dark:text-sky-300">
                    My Location
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {[city?.admin1, city?.country].filter(Boolean).join(', ')}
                <span className="mx-2 opacity-50">•</span>
                <span>
                  {shortDate}, {localClock}
                </span>
                {meta?.timezoneAbbreviation && (
                  <span className="ml-1.5 text-xs text-slate-500 dark:text-slate-400">
                    ({meta.timezoneAbbreviation})
                  </span>
                )}
              </p>
            </div>

            {/* Day / Night Indicator */}
            <div
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-sm ${
                current.isDay
                  ? 'bg-amber-400/20 text-amber-800 border border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-200'
                  : 'bg-indigo-500/20 text-indigo-900 border border-indigo-400/30 dark:bg-indigo-400/20 dark:text-indigo-200'
              }`}
              aria-label={`Current time of day: ${current.isDay ? 'Daytime' : 'Nighttime'}`}
            >
              {current.isDay ? (
                <>
                  <Sun size={14} className="text-amber-500 dark:text-amber-300" aria-hidden="true" />
                  <span>Daytime</span>
                </>
              ) : (
                <>
                  <Moon size={14} className="text-indigo-600 dark:text-indigo-300" aria-hidden="true" />
                  <span>Nighttime</span>
                </>
              )}
            </div>
          </div>

          {/* Main Temperature Display + Animated Icon */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-7 pt-1">
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-3xl bg-white/45 dark:bg-white/5 border border-white/50 dark:border-white/10 shadow-inner">
                <WeatherIcon
                  code={current.weatherCode}
                  isDay={current.isDay}
                  size={56}
                  animated
                />
              </div>

              <div>
                <div className="font-display text-6xl sm:text-7xl font-extrabold tracking-tighter text-slate-900 dark:text-white leading-none">
                  {formatTemp(current.temperature, unit)}
                  <span className="text-3xl sm:text-4xl font-bold text-slate-500 dark:text-slate-400 align-top ml-0.5">
                    {unit}
                  </span>
                </div>
                <p className="mt-2 text-lg font-semibold text-slate-800 dark:text-slate-100">
                  {condition.label}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 border-l border-slate-900/10 dark:border-white/10 pl-5 text-sm">
              <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
                <Thermometer size={16} className="text-rose-500 dark:text-rose-400" aria-hidden="true" />
                <span>
                  Feels like{' '}
                  <strong className="font-semibold">
                    {formatTemp(current.apparentTemperature, unit, true)}
                  </strong>
                </span>
              </div>
              {today && (
                <div className="text-slate-600 dark:text-slate-300">
                  High <strong className="font-semibold">{formatTemp(today.tempMax, unit, true)}</strong>
                  <span className="mx-1.5 opacity-40">/</span>
                  Low <strong className="font-semibold">{formatTemp(today.tempMin, unit, true)}</strong>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: 2x2 Key Atmospheric Metrics */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:w-[400px] shrink-0">
          {metrics.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-2xl bg-white/45 dark:bg-slate-900/45 border border-white/55 dark:border-white/10 p-4 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {item.label}
                  </span>
                  <Icon size={17} className={item.accent} aria-hidden="true" />
                </div>
                <div className="font-display mt-2 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {item.value}
                </div>
                <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {item.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
