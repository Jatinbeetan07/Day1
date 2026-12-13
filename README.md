# SkyCast – Weather Forecast

A modern, responsive weather dashboard built with **React**, **Vite**, **Tailwind CSS**, and **Lucide React**, powered by the free, keyless **Open-Meteo Weather & Geocoding APIs**.

## Features

- **Worldwide City Search**: Real-time autocomplete suggestions via Open-Meteo Geocoding API with keyboard navigation (`↑`, `↓`, `Enter`, `Esc`) and graceful handling of invalid city names.
- **Current Weather**: Large temperature display, feels-like temperature, condition label, dynamic weather icon, day/night indicator, humidity, wind speed, precipitation, and atmospheric pressure.
- **24-Hour Hourly Forecast**: Horizontally scrollable next-24-hour forecast cards with local hour labels, weather icons, temperatures, and rain probability.
- **7-Day Forecast**: Daily weather outlook with weather icons, min/max temperature range bars, rain probability, day names, and dates.
- **Weather Details**: Sunrise & sunset daylight progress bar, UV index severity meter & sun-safety advice, wind direction compass, and horizontal visibility.
- **Geolocation Support**: "Use My Location" button using the browser Geolocation API with graceful handling for permission denials or timeouts.
- **Settings & Persistence**: Instant `°C` / `°F` toggle, Light/Dark mode toggle, and automatic persistence of your theme, unit, and last searched city in `localStorage`.

## Tech Stack

- **Frontend**: React 19 + Vite
- **Styling**: Tailwind CSS v4 (glassmorphism, weather-reactive gradients, responsive layout)
- **Icons**: Lucide React
- **APIs**:
  - [Open-Meteo Weather Forecast API](https://api.open-meteo.com/v1/forecast)
  - [Open-Meteo Geocoding API](https://geocoding-api.open-meteo.com/v1/search)

## Project Structure

```text
src/
├── components/
│   ├── CitySearch.jsx
│   ├── CurrentWeather.jsx
│   ├── ErrorBanner.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── HourlyForecast.jsx
│   ├── LoadingSkeleton.jsx
│   ├── WeatherDetails.jsx
│   ├── WeatherIcon.jsx
│   └── WeeklyForecast.jsx
├── hooks/
│   ├── useLocalStorage.js
│   └── useWeather.js
├── services/
│   └── weatherApi.js
├── utils/
│   └── weatherHelpers.js
├── App.jsx
├── index.css
└── main.jsx
```

## Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open the local URL printed by Vite (typically `http://localhost:5173`).

3. **Create a production build**:
   ```bash
   npm run build
   ```

4. **Preview the production build locally**:
   ```bash
   npm run preview
   ```

## Deployment on Vercel

This repository is pre-configured for Vercel (`vercel.json`):

1. Push your code to a GitHub, GitLab, or Bitbucket repository.
2. Go to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import the repository. Vercel automatically detects **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy** (no environment variables or API keys are required).

Or deploy directly with the Vercel CLI:
```bash
npm i -g vercel
vercel
```

## Attribution

Weather and geocoding data provided by [Open-Meteo.com](https://open-meteo.com/).
# Day1
