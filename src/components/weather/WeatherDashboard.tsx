import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';
import type {
  LanguageCode,
  LiveWeatherPayload,
  WeatherCropId,
  WeatherLocation,
} from '../../../shared/types.ts';
import type { TranslationDictionary } from '../../translations/index.ts';
import {
  CLIENT_WEATHER_CACHE_TTL_MS,
  weatherService,
} from '../../services/weatherService.ts';
import { WeatherLocationSearch } from './WeatherLocationSearch.tsx';
import { CurrentWeatherCard } from './CurrentWeatherCard.tsx';
import { HourlyForecast } from './HourlyForecast.tsx';
import { WeeklyForecast } from './WeeklyForecast.tsx';
import { AgriculturalWeatherInsights } from './AgriculturalWeatherInsights.tsx';
import { CropWeatherSelector } from './CropWeatherSelector.tsx';
import { WeatherAssistant } from './WeatherAssistant.tsx';

interface WeatherDashboardProps {
  language: LanguageCode;
  t: TranslationDictionary;
}

function formatUpdatedTime(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function WeatherDashboard({ language, t }: WeatherDashboardProps) {
  const [location, setLocation] = useState<WeatherLocation>(
    () => weatherService.getSavedLocation() ?? weatherService.getDefaultLocation()
  );
  const [selectedCrop, setSelectedCrop] = useState<WeatherCropId>(
    () => weatherService.getSavedCrop()
  );
  const [weather, setWeather] = useState<LiveWeatherPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [detectingLocation, setDetectingLocation] = useState<boolean>(false);
  const [locationNotice, setLocationNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const locationRef = useRef(location);
  locationRef.current = location;

  const fetchWeather = useCallback(
    async (targetLocation: WeatherLocation, options?: { forceRefresh?: boolean }) => {
      const isForce = Boolean(options?.forceRefresh);
      if (isForce) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      try {
        const payload = await weatherService.getForecast(targetLocation, {
          forceRefresh: isForce,
        });
        setWeather(payload);
      } catch (err) {
        // NEVER silently replace live weather with fake fallback data!
        setWeather(null);
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to fetch live weather from Open-Meteo. Please check your connection and retry.'
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  // Initial fetch for saved or default location
  useEffect(() => {
    void fetchWeather(location);
  }, [location, fetchWeather]);

  // Periodic automatic refresh every 15 minutes
  useEffect(() => {
    const interval = window.setInterval(() => {
      void fetchWeather(locationRef.current, { forceRefresh: true });
    }, CLIENT_WEATHER_CACHE_TTL_MS);
    return () => window.clearInterval(interval);
  }, [fetchWeather]);

  const handleSelectLocation = (newLocation: WeatherLocation) => {
    weatherService.saveLocation(newLocation);
    setLocationNotice(null);
    setLocation(newLocation);
  };

  const handleDetectLocation = async () => {
    setDetectingLocation(true);
    setLocationNotice(null);
    try {
      const result = await weatherService.detectBrowserLocation();
      if (result.status === 'granted') {
        weatherService.saveLocation(result.location);
        setLocation(result.location);
      } else if (result.status === 'denied') {
        setLocationNotice(t.weather.permissionDeniedHint);
      } else {
        setLocationNotice(result.message);
      }
    } finally {
      setDetectingLocation(false);
    }
  };

  const handleSelectCrop = (cropId: WeatherCropId) => {
    weatherService.saveCrop(cropId);
    setSelectedCrop(cropId);
  };

  return (
    <div className="space-y-6 min-w-0">
      {/* Page Header */}
      <header className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#14281E] dark:text-[#F3F7F4]">
          {t.weather.pageTitle}
        </h1>
        <p className="text-sm text-[#4A5951] dark:text-[#B5C4BA] max-w-3xl">
          {t.weather.pageSubtitle}
        </p>
      </header>

      {/* Location Search, Geolocation, & Refresh Bar */}
      <WeatherLocationSearch
        currentLocation={location}
        onSelectLocation={handleSelectLocation}
        onDetectLocation={() => void handleDetectLocation()}
        onRefresh={() => void fetchWeather(location, { forceRefresh: true })}
        detectingLocation={detectingLocation}
        refreshing={refreshing}
        locationNotice={locationNotice}
        lastUpdatedLabel={formatUpdatedTime(weather?.fetched_at ?? null)}
        t={t}
      />

      {/* Loading Skeleton */}
      {loading && !weather && (
        <div
          aria-busy="true"
          className="space-y-4 animate-pulse"
        >
          <div className="h-56 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#141E19]" />
          <div className="h-36 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#141E19]" />
          <div className="h-64 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#141E19]" />
        </div>
      )}

      {/* Honest Error State — Never Displays Fabricated Fallback Weather */}
      {error && !loading && (
        <section
          role="alert"
          data-testid="weather-error-state"
          className="p-6 rounded-lg border border-[#E5C6B8] dark:border-[#4D2E25] bg-[#FDF4F0] dark:bg-[#231512] space-y-3"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#9A4216] dark:text-[#E59B6B] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-[#5E2410] dark:text-[#F4C2A6]">
                {t.weather.errorTitle}
              </h2>
              <p className="text-sm text-[#7A3519] dark:text-[#E5A383] leading-relaxed">
                {error}
              </p>
            </div>
          </div>
          <div>
            <button
              type="button"
              onClick={() => void fetchWeather(location, { forceRefresh: true })}
              data-testid="weather-retry-btn"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1B4332] hover:bg-[#143326] dark:bg-[#2D6A4F] dark:hover:bg-[#388060] text-xs font-medium text-[#FAF8F4] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.weather.retryButton}</span>
            </button>
          </div>
        </section>
      )}

      {/* Live Weather Dashboard Sections */}
      {weather && (
        <div className="space-y-6 min-w-0">
          <CurrentWeatherCard weather={weather} language={language} t={t} />

          <HourlyForecast hours={weather.hourly_24h} t={t} />

          <WeeklyForecast days={weather.daily_7d} language={language} t={t} />

          <AgriculturalWeatherInsights
            insights={weather.agricultural_insights}
            modeledSoil={weather.modeled_soil}
            t={t}
          />

          <CropWeatherSelector
            weather={weather}
            selectedCrop={selectedCrop}
            onSelectCrop={handleSelectCrop}
            language={language}
            t={t}
          />

          <WeatherAssistant
            weather={weather}
            selectedCrop={selectedCrop}
            language={language}
            t={t}
          />
        </div>
      )}
    </div>
  );
}
