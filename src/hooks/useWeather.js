import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchWeatherForecast } from '../services/weatherApi';
import { useLocalStorage } from './useLocalStorage';

const DEFAULT_CITY = {
  name: 'London',
  country: 'United Kingdom',
  admin1: 'England',
  latitude: 51.5085,
  longitude: -0.1257,
  isCurrentLocation: false,
};

function formatTimezoneLocation(timezone) {
  if (!timezone || typeof timezone !== 'string') return 'Current Location';
  const parts = timezone.split('/');
  const cityPart = parts[parts.length - 1];
  return cityPart ? cityPart.replace(/_/g, ' ') : 'Current Location';
}

export function useWeather() {
  const [selectedCity, setSelectedCity] = useLocalStorage('skycast_last_city', DEFAULT_CITY);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState(null);
  const [refreshTick, setRefreshTick] = useState(0);
  const abortControllerRef = useRef(null);

  const loadWeather = useCallback(async (city) => {
    if (!city || city.latitude == null || city.longitude == null) return;

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const data = await fetchWeatherForecast(city.latitude, city.longitude, controller.signal);
      setWeather(data);

      // If this came from geolocation and had a generic placeholder name, refine it using Open-Meteo's timezone
      if (city.isCurrentLocation && city.name === 'Current Location' && data.meta?.timezone) {
        const areaName = formatTimezoneLocation(data.meta.timezone);
        setSelectedCity((prev) =>
          prev?.isCurrentLocation
            ? {
                ...prev,
                name: areaName,
                country: data.meta.timezone.split('/')[0]?.replace(/_/g, ' ') || 'Local Timezone',
              }
            : prev
        );
      }
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError(err.message || 'Failed to load weather data. Please try again.');
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [setSelectedCity]);

  useEffect(() => {
    loadWeather(selectedCity);
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [selectedCity?.latitude, selectedCity?.longitude, refreshTick, loadWeather]);

  const selectCity = useCallback(
    (city) => {
      setError(null);
      setSelectedCity({
        name: city.name,
        country: city.country || '',
        admin1: city.admin1 || '',
        latitude: city.latitude,
        longitude: city.longitude,
        isCurrentLocation: false,
      });
    },
    [setSelectedCity]
  );

  const useCurrentLocation = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setError('Geolocation is not supported by your browser. Try searching for your city instead.');
      return;
    }

    setLocating(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        setSelectedCity({
          name: 'Current Location',
          country: 'GPS Coordinates',
          admin1: '',
          latitude: Number(position.coords.latitude.toFixed(4)),
          longitude: Number(position.coords.longitude.toFixed(4)),
          isCurrentLocation: true,
        });
      },
      (geoError) => {
        setLocating(false);
        switch (geoError.code) {
          case geoError.PERMISSION_DENIED:
            setError(
              'Location access was denied. Please enable location permissions in your browser or search for a city above.'
            );
            break;
          case geoError.POSITION_UNAVAILABLE:
            setError('Your current location is unavailable right now. Please search for a city manually.');
            break;
          case geoError.TIMEOUT:
            setError('Location request timed out. Please try again or search for a city.');
            break;
          default:
            setError('Unable to retrieve your location. Please search for a city manually.');
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  }, [setSelectedCity]);

  const refresh = useCallback(() => {
    setRefreshTick((t) => t + 1);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    selectedCity,
    weather,
    loading,
    locating,
    error,
    selectCity,
    useCurrentLocation,
    refresh,
    clearError,
  };
}
