import {
  Sun,
  Moon,
  CloudSun,
  CloudMoon,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
} from 'lucide-react';
import { getWeatherInfo } from '../utils/weatherHelpers';

export default function WeatherIcon({
  code,
  isDay = true,
  size = 24,
  className = '',
  animated = false,
}) {
  const { icon, label } = getWeatherInfo(code);
  const animClass = animated ? 'animate-float-slow' : '';

  const commonProps = {
    size,
    'aria-label': label,
    role: 'img',
    strokeWidth: 1.85,
  };

  switch (icon) {
    case 'clear':
      return isDay ? (
        <Sun
          {...commonProps}
          className={`text-amber-400 drop-shadow-[0_0_14px_rgba(251,191,36,0.45)] ${animClass} ${className}`}
        />
      ) : (
        <Moon
          {...commonProps}
          className={`text-indigo-200 drop-shadow-[0_0_12px_rgba(199,210,254,0.4)] ${animClass} ${className}`}
        />
      );
    case 'partly-cloudy':
      return isDay ? (
        <CloudSun
          {...commonProps}
          className={`text-amber-400 dark:text-amber-300 ${animClass} ${className}`}
        />
      ) : (
        <CloudMoon
          {...commonProps}
          className={`text-indigo-300 ${animClass} ${className}`}
        />
      );
    case 'cloudy':
      return (
        <Cloud
          {...commonProps}
          className={`text-slate-500 dark:text-slate-300 ${animClass} ${className}`}
        />
      );
    case 'fog':
      return (
        <CloudFog
          {...commonProps}
          className={`text-slate-400 dark:text-slate-300 ${animClass} ${className}`}
        />
      );
    case 'drizzle':
      return (
        <CloudDrizzle
          {...commonProps}
          className={`text-sky-500 dark:text-sky-300 ${animClass} ${className}`}
        />
      );
    case 'rain':
    case 'heavy-rain':
      return (
        <CloudRain
          {...commonProps}
          className={`text-blue-500 dark:text-sky-400 ${animClass} ${className}`}
        />
      );
    case 'sleet':
    case 'snow':
      return (
        <CloudSnow
          {...commonProps}
          className={`text-cyan-500 dark:text-cyan-200 ${animClass} ${className}`}
        />
      );
    case 'thunder':
      return (
        <CloudLightning
          {...commonProps}
          className={`text-amber-500 dark:text-yellow-300 ${animClass} ${className}`}
        />
      );
    default:
      return (
        <Cloud
          {...commonProps}
          className={`text-slate-500 dark:text-slate-300 ${animClass} ${className}`}
        />
      );
  }
}
