import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CloudRain,
  Droplets,
  MapPin,
  RotateCcw,
  Wind,
} from 'lucide-react';
import type { LanguageCode, LiveWeatherPayload } from '../../../shared/types.ts';
import { getLocalizedWeatherCondition } from '../../../shared/weatherIntelligence.ts';
import type { TranslationDictionary } from '../../translations/index.ts';
import {
  formatLocationLabel,
  weatherService,
} from '../../services/weatherService.ts';
import { WeatherConditionIcon } from './WeatherConditionIcon.tsx';

interface DashboardWeatherWidgetProps {
  language: LanguageCode;
  t: TranslationDictionary;
  onOpenWeatherPage: () => void;
}

export function DashboardWeatherWidget({
  language,
  t,
  onOpenWeatherPage,
}: DashboardWeatherWidgetProps) {
  const [weather, setWeather] = useState<LiveWeatherPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadWeather = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);
    const activeLoc = weatherService.getSavedLocation() ?? weatherService.getDefaultLocation();
    try {
      const data = await weatherService.getForecast(activeLoc, { forceRefresh });
      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError(
        err instanceof Error ? err.message : 'Unable to fetch live weather from Open-Meteo.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadWeather(false);
  }, [loadWeather]);

  const maxRainProb24h = weather
    ? Math.max(
        0,
        ...weather.hourly_24h
          .map((h) => h.rain_probability_percent)
          .filter((v): v is number => typeof v === 'number' && Number.isFinite(v))
      )
    : null;

  return (
    <section
      aria-label={t.weather.dashboardWidgetTitle}
      data-testid="dashboard-weather-widget"
      className="p-5 sm:p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <p className="text-xs font-medium text-[#2D6A4F] dark:text-[#74C69D]">
            {t.weather.dataSourceLabel}
          </p>
          <h2 className="text-lg font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            {t.weather.dashboardWidgetTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenWeatherPage}
          data-testid="dashboard-open-weather-btn"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4332] dark:text-[#74C69D] hover:underline whitespace-nowrap cursor-pointer"
        >
          <span>{t.weather.openFullWeather}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {loading && (
        <div className="h-24 rounded-md bg-[#F4F0E8] dark:bg-[#101915] animate-pulse" />
      )}

      {!loading && error && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-md border border-[#E5C6B8] dark:border-[#4D2E25] bg-[#FDF4F0] dark:bg-[#231512] text-xs text-[#7A3519] dark:text-[#E5A383]">
          <span className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </span>
          <button
            type="button"
            onClick={() => void loadWeather(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#C9917A] dark:border-[#6B3F33] font-medium cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>{t.weather.retryButton}</span>
          </button>
        </div>
      )}

      {!loading && weather && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Location & Primary Temp */}
          <div className="lg:col-span-5 flex items-center gap-4 min-w-0">
            <div className="p-3 rounded-md border border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4] dark:bg-[#101915] shrink-0">
              <WeatherConditionIcon icon={weather.current.icon} className="w-7 h-7" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-[#5E6B63] dark:text-[#96A69C] flex items-center gap-1 truncate">
                <MapPin className="w-3 h-3 shrink-0 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
                <span className="truncate">{formatLocationLabel(weather.location)}</span>
              </p>
              <div className="flex items-baseline gap-2.5 mt-0.5">
                <span className="text-3xl font-semibold font-mono-tabular text-[#14281E] dark:text-[#F3F7F4]">
                  {weather.current.temperature_c}°C
                </span>
                <span className="text-xs text-[#4A5951] dark:text-[#B5C4BA] truncate">
                  {getLocalizedWeatherCondition(weather.current.condition_localized, language)}
                </span>
              </div>
            </div>
          </div>

          {/* Key Field Metrics */}
          <div className="lg:col-span-7 grid grid-cols-3 gap-3">
            <div className="p-3 rounded-md border border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4] dark:bg-[#101915]">
              <p className="text-[11px] text-[#647169] dark:text-[#96A69C] flex items-center gap-1">
                <Droplets className="w-3 h-3 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
                <span>{t.weather.humidity}</span>
              </p>
              <p className="mt-1 text-base font-semibold font-mono-tabular text-[#14281E] dark:text-[#F3F7F4]">
                {weather.current.relative_humidity_percent}%
              </p>
            </div>

            <div className="p-3 rounded-md border border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4] dark:bg-[#101915]">
              <p className="text-[11px] text-[#647169] dark:text-[#96A69C] flex items-center gap-1">
                <CloudRain className="w-3 h-3 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
                <span className="truncate">{t.weather.next24hRain}</span>
              </p>
              <p className="mt-1 text-base font-semibold font-mono-tabular text-[#14281E] dark:text-[#F3F7F4]">
                {maxRainProb24h !== null ? `${maxRainProb24h}%` : '—'}
              </p>
            </div>

            <div className="p-3 rounded-md border border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4] dark:bg-[#101915]">
              <p className="text-[11px] text-[#647169] dark:text-[#96A69C] flex items-center gap-1">
                <Wind className="w-3 h-3 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
                <span>{t.weather.windSpeed}</span>
              </p>
              <p className="mt-1 text-base font-semibold font-mono-tabular text-[#14281E] dark:text-[#F3F7F4]">
                {weather.current.wind_speed_kmh} <span className="text-xs font-normal">km/h</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
