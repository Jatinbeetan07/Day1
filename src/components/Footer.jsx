import { Cloud } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-8 pb-8 pt-4 text-center text-xs text-slate-600 dark:text-slate-400">
      <div className="glass-card mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 rounded-2xl px-5 py-3.5">
        <div className="flex items-center gap-2">
          <Cloud size={15} className="text-sky-500" aria-hidden="true" />
          <span className="font-medium text-slate-700 dark:text-slate-200">
            SkyCast – Weather Forecast
          </span>
        </div>

        <p>
          Weather &amp; Geocoding data provided by{' '}
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-sky-700 underline decoration-sky-400/50 underline-offset-2 transition hover:text-sky-500 dark:text-sky-300 dark:hover:text-sky-200"
          >
            Open-Meteo API
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
