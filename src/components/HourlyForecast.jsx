import { useRef } from 'react';
import { Clock, Droplets, ChevronLeft, ChevronRight } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { formatTemp, formatHourLabel, getWeatherInfo } from '../utils/weatherHelpers';

export default function HourlyForecast({ hourly, unit }) {
  const scrollContainerRef = useRef(null);

  if (!hourly || hourly.length === 0) return null;

  const scrollByAmount = (direction) => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollBy({
      left: direction * 280,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-label="24-hour hourly weather forecast"
      className="glass-card animate-fade-slide-up rounded-3xl p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Clock size={18} className="text-sky-600 dark:text-sky-400" aria-hidden="true" />
          <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            24-Hour Forecast
          </h2>
        </div>

        <div className="hidden sm:flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Scroll hourly forecast left"
            className="glass-pill flex h-8 w-8 items-center justify-center rounded-xl text-slate-600 transition hover:bg-sky-500/15 hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-300"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Scroll hourly forecast right"
            className="glass-pill flex h-8 w-8 items-center justify-center rounded-xl text-slate-600 transition hover:bg-sky-500/15 hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-300"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className="hourly-scroll flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory"
      >
        {hourly.map((slot) => {
          const { label } = getWeatherInfo(slot.weatherCode);
          return (
            <div
              key={slot.time}
              className={`snap-start flex min-w-[84px] sm:min-w-[92px] flex-col items-center justify-between gap-2.5 rounded-2xl border px-3 py-3.5 text-center transition-all duration-200 ${
                slot.isNow
                  ? 'border-sky-400/70 bg-sky-500/15 shadow-sm dark:border-sky-400/50 dark:bg-sky-400/20'
                  : 'border-white/50 bg-white/40 hover:-translate-y-0.5 hover:bg-white/60 dark:border-white/10 dark:bg-slate-900/40 dark:hover:bg-slate-800/55'
              }`}
            >
              <span
                className={`text-xs font-semibold ${
                  slot.isNow
                    ? 'text-sky-700 dark:text-sky-300'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {slot.isNow ? 'Now' : formatHourLabel(slot.time)}
              </span>

              <div className="my-0.5" title={label}>
                <WeatherIcon
                  code={slot.weatherCode}
                  isDay={slot.isDay === 1}
                  size={28}
                />
              </div>

              <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                {formatTemp(slot.temperature, unit)}
              </span>

              <div
                className="flex items-center gap-1 rounded-full bg-sky-500/10 px-2 py-0.5 text-[11px] font-medium text-sky-700 dark:bg-sky-400/10 dark:text-sky-300"
                title={`Rain probability: ${slot.precipitationProbability}%`}
              >
                <Droplets size={11} aria-hidden="true" />
                <span>{slot.precipitationProbability}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
