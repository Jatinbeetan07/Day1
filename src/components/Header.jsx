import { CloudSun, LocateFixed, Sun, Moon, RefreshCw, Loader2 } from 'lucide-react';
import CitySearch from './CitySearch';

export default function Header({
  onSelectCity,
  onUseLocation,
  locating,
  unit,
  onToggleUnit,
  theme,
  onToggleTheme,
  onRefresh,
  loading,
}) {
  return (
    <header className="sticky top-0 z-40 pt-3 sm:pt-4">
      <div className="glass-card rounded-3xl px-4 py-3 sm:px-6 sm:py-3.5 transition-all duration-300">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Top row on mobile: Brand + quick actions */}
          <div className="flex items-center justify-between gap-3">
            <a
              href="#top"
              className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-xl"
              aria-label="SkyCast Weather Forecast home"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-md shadow-sky-500/25">
                <CloudSun size={22} strokeWidth={2.1} aria-hidden="true" />
              </div>
              <div>
                <span className="font-display block text-lg font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                  SkyCast
                </span>
                <span className="text-[11px] font-medium tracking-wide text-slate-500 dark:text-slate-400">
                  Weather Forecast by JATIN
                </span>
              </div>
            </a>

            {/* Mobile controls */}
            <div className="flex items-center gap-1.5 lg:hidden">
              <ControlButtons
                unit={unit}
                onToggleUnit={onToggleUnit}
                theme={theme}
                onToggleTheme={onToggleTheme}
                onRefresh={onRefresh}
                loading={loading}
              />
            </div>
          </div>

          {/* Search + Use My Location */}
          <div className="flex flex-1 items-center gap-2 lg:max-w-xl lg:mx-4">
            <div className="flex-1">
              <CitySearch onSelectCity={onSelectCity} />
            </div>
            <button
              type="button"
              onClick={onUseLocation}
              disabled={locating}
              title="Use my current location"
              aria-label="Use my current location"
              className="glass-pill inline-flex shrink-0 items-center gap-2 rounded-2xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-sky-500/15 hover:text-sky-700 active:scale-95 disabled:opacity-60 dark:text-slate-200 dark:hover:bg-sky-400/20 dark:hover:text-sky-300"
            >
              {locating ? (
                <Loader2 size={17} className="animate-spin text-sky-500" aria-hidden="true" />
              ) : (
                <LocateFixed size={17} className="text-sky-600 dark:text-sky-400" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{locating ? 'Locating...' : 'Use My Location'}</span>
            </button>
          </div>

          {/* Desktop controls */}
          <div className="hidden lg:flex items-center gap-2">
            <ControlButtons
              unit={unit}
              onToggleUnit={onToggleUnit}
              theme={theme}
              onToggleTheme={onToggleTheme}
              onRefresh={onRefresh}
              loading={loading}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function ControlButtons({ unit, onToggleUnit, theme, onToggleTheme, onRefresh, loading }) {
  return (
    <>
      {/* Unit Toggle */}
      <button
        type="button"
        onClick={onToggleUnit}
        aria-label={`Switch temperature unit to ${unit === 'C' ? 'Fahrenheit' : 'Celsius'}`}
        title={`Switch to °${unit === 'C' ? 'F' : 'C'}`}
        className="glass-pill flex items-center rounded-2xl p-1 text-xs font-semibold transition-all duration-200 hover:border-sky-400/50"
      >
        <span
          className={`rounded-xl px-2.5 py-1.5 transition-all ${
            unit === 'C'
              ? 'bg-sky-500 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          °C
        </span>
        <span
          className={`rounded-xl px-2.5 py-1.5 transition-all ${
            unit === 'F'
              ? 'bg-sky-500 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          °F
        </span>
      </button>

      {/* Refresh Button */}
      <button
        type="button"
        onClick={onRefresh}
        disabled={loading}
        aria-label="Refresh weather data"
        title="Refresh weather data"
        className="glass-pill flex h-10 w-10 items-center justify-center rounded-2xl text-slate-700 transition-all duration-200 hover:bg-sky-500/15 hover:text-sky-600 active:scale-95 disabled:opacity-50 dark:text-slate-200 dark:hover:bg-sky-400/20 dark:hover:text-sky-300"
      >
        <RefreshCw size={17} className={loading ? 'animate-spin' : ''} aria-hidden="true" />
      </button>

      {/* Light / Dark Theme Toggle */}
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        className="glass-pill flex h-10 w-10 items-center justify-center rounded-2xl text-slate-700 transition-all duration-200 hover:bg-amber-500/15 hover:text-amber-600 active:scale-95 dark:text-slate-200 dark:hover:bg-indigo-400/20 dark:hover:text-amber-300"
      >
        {theme === 'dark' ? (
          <Sun size={18} className="text-amber-300" aria-hidden="true" />
        ) : (
          <Moon size={18} className="text-indigo-600" aria-hidden="true" />
        )}
      </button>
    </>
  );
}
