import { CalendarDays, Droplets } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { formatTemp, formatDayDate, getWeatherInfo } from '../utils/weatherHelpers';

export default function WeeklyForecast({ daily, unit }) {
  if (!daily || daily.length === 0) return null;

  const weekMin = Math.min(...daily.map((d) => d.tempMin));
  const weekMax = Math.max(...daily.map((d) => d.tempMax));
  const totalSpan = Math.max(weekMax - weekMin, 1);

  return (
    <section
      aria-label="7-day weather forecast"
      className="glass-card animate-fade-slide-up rounded-3xl p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center gap-2">
        <CalendarDays size={18} className="text-sky-600 dark:text-sky-400" aria-hidden="true" />
        <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
          7-Day Forecast
        </h2>
      </div>

      <div className="divide-y divide-slate-900/10 dark:divide-white/10">
        {daily.map((day) => {
          const { dayName, shortDate } = formatDayDate(day.date, day.isToday);
          const condition = getWeatherInfo(day.weatherCode);

          const leftPct = ((day.tempMin - weekMin) / totalSpan) * 100;
          const widthPct = Math.max(((day.tempMax - day.tempMin) / totalSpan) * 100, 8);

          return (
            <div
              key={day.date}
              className="grid grid-cols-[minmax(88px,1fr)_auto_minmax(56px,auto)_minmax(110px,1.5fr)] sm:grid-cols-[minmax(120px,1.1fr)_1.1fr_80px_1.6fr] items-center gap-2 sm:gap-4 py-3.5 first:pt-1 last:pb-1"
            >
              {/* Day & Date */}
              <div>
                <div
                  className={`text-sm font-semibold ${
                    day.isToday
                      ? 'text-sky-700 dark:text-sky-300'
                      : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {dayName}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{shortDate}</div>
              </div>

              {/* Icon & Condition */}
              <div className="flex items-center gap-2.5 min-w-0">
                <WeatherIcon code={day.weatherCode} isDay size={24} className="shrink-0" />
                <span className="hidden sm:inline truncate text-sm text-slate-700 dark:text-slate-200">
                  {condition.label}
                </span>
              </div>

              {/* Rain Probability */}
              <div
                className="flex items-center justify-end sm:justify-start gap-1 text-xs font-medium text-sky-700 dark:text-sky-300"
                title={`Precipitation probability: ${day.precipitationProbability}%`}
              >
                <Droplets size={13} aria-hidden="true" />
                <span>{day.precipitationProbability}%</span>
              </div>

              {/* Min / Bar / Max */}
              <div className="flex items-center gap-2.5">
                <span className="w-9 text-right text-sm font-medium text-slate-500 dark:text-slate-400">
                  {formatTemp(day.tempMin, unit)}
                </span>

                <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
                  <div
                    className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-sky-400 via-amber-300 to-orange-400"
                    style={{
                      left: `${leftPct}%`,
                      width: `${Math.min(widthPct, 100 - leftPct)}%`,
                    }}
                  />
                </div>

                <span className="w-9 text-left font-display text-sm font-bold text-slate-900 dark:text-white">
                  {formatTemp(day.tempMax, unit)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
