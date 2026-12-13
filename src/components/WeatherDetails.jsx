import { Sunrise, Sunset, SunMedium, Compass, Eye, Navigation } from 'lucide-react';
import {
  formatClockTime,
  getDaylightProgress,
  getUvInfo,
  getWindDirection,
  formatVisibility,
} from '../utils/weatherHelpers';

export default function WeatherDetails({ weather }) {
  if (!weather?.current) return null;

  const { current } = weather;
  const sunriseLabel = formatClockTime(current.sunrise);
  const sunsetLabel = formatClockTime(current.sunset);
  const daylightPct = getDaylightProgress(current.time, current.sunrise, current.sunset);

  const uvValue = current.uvIndex != null ? Number(current.uvIndex.toFixed(1)) : null;
  const uvInfo = getUvInfo(uvValue);
  const uvBarPct = uvValue != null ? Math.min(100, Math.round((uvValue / 11) * 100)) : 0;

  const windDir = getWindDirection(current.windDirection);
  const visibility = formatVisibility(current.visibility);

  return (
    <section
      aria-label="Detailed weather metrics"
      className="animate-fade-slide-up grid grid-cols-1 gap-4 sm:grid-cols-2"
    >
      {/* Sunrise & Sunset */}
      <div className="glass-card rounded-3xl p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Sunrise &amp; Sunset
          </span>
          <Sunrise size={18} className="text-amber-500 dark:text-amber-400" aria-hidden="true" />
        </div>

        <div className="space-y-3">
          <div className="relative h-2 w-full rounded-full bg-slate-900/10 dark:bg-white/10 overflow-visible">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-indigo-400 transition-all duration-500"
              style={{ width: `${daylightPct}%` }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-4 w-4 rounded-full border-2 border-white bg-amber-400 shadow-md dark:border-slate-900"
              style={{ left: `${daylightPct}%` }}
              aria-hidden="true"
            />
          </div>

          <div className="flex items-center justify-between pt-1">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <Sunrise size={14} className="text-amber-500" aria-hidden="true" />
                <span>Sunrise</span>
              </div>
              <div className="font-display mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
                {sunriseLabel}
              </div>
            </div>

            <div className="text-right">
              <div className="flex items-center justify-end gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <Sunset size={14} className="text-orange-500" aria-hidden="true" />
                <span>Sunset</span>
              </div>
              <div className="font-display mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
                {sunsetLabel}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* UV Index */}
      <div className="glass-card rounded-3xl p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            UV Index
          </span>
          <SunMedium size={18} className="text-amber-500 dark:text-amber-300" aria-hidden="true" />
        </div>

        <div className="flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
              {uvValue != null ? uvValue : 'N/A'}
            </span>
            <span className={`text-sm font-bold ${uvInfo.color}`}>{uvInfo.level}</span>
          </div>
          {current.uvIndexMax != null && (
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Peak {Number(current.uvIndexMax.toFixed(1))}
            </span>
          )}
        </div>

        <div className="space-y-2">
          <div className="relative h-2 w-full rounded-full bg-gradient-to-r from-emerald-400 via-amber-400 via-60% to-purple-500">
            <div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full border-2 border-white bg-slate-900 shadow dark:border-slate-900 dark:bg-white"
              style={{ left: `${uvBarPct}%` }}
              aria-hidden="true"
            />
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">{uvInfo.advice}</p>
        </div>
      </div>

      {/* Wind Direction */}
      <div className="glass-card rounded-3xl p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Wind Direction
          </span>
          <Compass size={18} className="text-teal-500 dark:text-teal-400" aria-hidden="true" />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                {windDir.label}
              </span>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {current.windDirection != null ? `${Math.round(current.windDirection)}°` : ''}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              {windDir.full} • {Math.round(current.windSpeed)} km/h
            </p>
          </div>

          {/* Compass Dial */}
          <div
            className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-slate-900/10 bg-white/45 dark:border-white/15 dark:bg-slate-900/50"
            aria-label={`Wind blowing from ${windDir.full} (${Math.round(current.windDirection ?? 0)} degrees)`}
          >
            <span className="absolute top-1 text-[9px] font-bold text-slate-400">N</span>
            <Navigation
              size={20}
              className="text-sky-600 dark:text-sky-400 transition-transform duration-500"
              style={{
                transform: `rotate(${(current.windDirection ?? 0) - 45}deg)`,
              }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Visibility */}
      <div className="glass-card rounded-3xl p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Visibility
          </span>
          <Eye size={18} className="text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
        </div>

        <div>
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
              {visibility.value}
            </span>
            <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300">
              {visibility.label}
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
            {current.visibility != null
              ? 'Horizontal atmospheric visibility at current hour.'
              : 'Visibility telemetry unavailable for this station.'}
          </p>
        </div>
      </div>
    </section>
  );
}
