import { useEffect } from 'react';
import Header from './components/Header';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import WeeklyForecast from './components/WeeklyForecast';
import WeatherDetails from './components/WeatherDetails';
import LoadingSkeleton from './components/LoadingSkeleton';
import ErrorBanner from './components/ErrorBanner';
import Footer from './components/Footer';
import { useWeather } from './hooks/useWeather';
import { useLocalStorage } from './hooks/useLocalStorage';
import { getBackgroundGradient } from './utils/weatherHelpers';

function getInitialTheme() {
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export default function App() {
  const [unit, setUnit] = useLocalStorage('skycast_unit', 'C');
  const [theme, setTheme] = useLocalStorage('skycast_theme', getInitialTheme);

  const {
    selectedCity,
    weather,
    loading,
    locating,
    error,
    selectCity,
    useCurrentLocation,
    refresh,
    clearError,
  } = useWeather();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleUnit = () => {
    setUnit((prev) => (prev === 'C' ? 'F' : 'C'));
  };

  const bgGradient = weather
    ? getBackgroundGradient(weather.current.weatherCode, weather.current.isDay)
    : 'from-sky-100 via-indigo-50 to-blue-100 dark:from-slate-950 dark:via-slate-900 dark:to-sky-950';

  return (
    <div
      id="top"
      className={`relative min-h-screen bg-gradient-to-br ${bgGradient} text-slate-900 transition-colors duration-700 dark:text-slate-100`}
    >
      {/* Ambient decorative background orbs */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-sky-400/25 blur-3xl dark:bg-sky-500/15" />
        <div className="absolute right-[-6rem] top-1/4 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-600/15" />
        <div className="absolute bottom-[-5rem] left-1/3 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl dark:bg-cyan-500/10" />
      </div>

      {/* Main Content Shell */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-4 sm:px-6 lg:px-8">
        <Header
          onSelectCity={selectCity}
          onUseLocation={useCurrentLocation}
          locating={locating}
          unit={unit}
          onToggleUnit={toggleUnit}
          theme={theme}
          onToggleTheme={toggleTheme}
          onRefresh={refresh}
          loading={loading}
        />

        <main className="mt-6 flex-1 space-y-6">
          <ErrorBanner
            message={error}
            onRetry={refresh}
            onDismiss={clearError}
          />

          {loading && !weather ? (
            <LoadingSkeleton />
          ) : weather ? (
            <>
              <CurrentWeather
                city={selectedCity}
                weather={weather}
                unit={unit}
              />

              <HourlyForecast
                hourly={weather.hourly}
                unit={unit}
              />

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
                <div className="lg:col-span-7">
                  <WeeklyForecast
                    daily={weather.daily}
                    unit={unit}
                  />
                </div>
                <div className="lg:col-span-5">
                  <WeatherDetails weather={weather} />
                </div>
              </div>
            </>
          ) : null}
        </main>

        <Footer />
      </div>
    </div>
  );
}
