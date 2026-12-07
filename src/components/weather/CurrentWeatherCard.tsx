import {
  Cloud,
  CloudRain,
  Compass,
  Droplets,
  Sun,
  Sunrise,
  Sunset,
  Wind,
} from 'lucide-react';
import type { LanguageCode, LiveWeatherPayload } from '../../../shared/types.ts';
import { getLocalizedWeatherCondition } from '../../../shared/weatherIntelligence.ts';
import type { TranslationDictionary } from '../../translations/index.ts';
import { formatLocationLabel } from '../../services/weatherService.ts';
import { WeatherConditionIcon } from './WeatherConditionIcon.tsx';

interface CurrentWeatherCardProps {
  weather: LiveWeatherPayload;
  language: LanguageCode;
  t: TranslationDictionary;
}

function formatClockTime(isoLocal: string | null): string {
  if (!isoLocal) return '—';
  const match = isoLocal.match(/T(\d{2}):(\d{2})/);
  if (!match) return isoLocal;
  const hour = Number.parseInt(match[1], 10);
  const minute = match[2];
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${minute} ${suffix}`;
}

export function CurrentWeatherCard({ weather, language, t }: CurrentWeatherCardProps) {
  const { current, location } = weather;
  const conditionText = getLocalizedWeatherCondition(current.condition_localized, language);

  const metrics = [
    {
      label: t.weather.humidity,
      value: `${current.relative_humidity_percent}%`,
      icon: Droplets,
    },
    {
      label: t.weather.windSpeed,
      value: `${current.wind_speed_kmh} km/h`,
      icon: Wind,
    },
    {
      label: t.weather.windDirection,
      value: `${current.wind_direction_cardinal} (${current.wind_direction_deg}°)`,
      icon: Compass,
    },
    {
      label: t.weather.rainfall,
      value: `${current.rainfall_mm} mm`,
      icon: CloudRain,
    },
    {
      label: t.weather.cloudCover,
      value: `${current.cloud_cover_percent}%`,
      icon: Cloud,
    },
    {
      label: t.weather.uvIndex,
      value:
        current.uv_index !== null
          ? `${current.uv_index}${current.uv_index_max_today !== null ? ` (max ${current.uv_index_max_today})` : ''}`
          : '—',
      icon: Sun,
    },
    {
      label: t.weather.sunrise,
      value: formatClockTime(current.sunrise),
      icon: Sunrise,
    },
    {
      label: t.weather.sunset,
      value: formatClockTime(current.sunset),
      icon: Sunset,
    },
  ];

  return (
    <section
      aria-label="Current weather conditions"
      data-testid="current-weather-card"
      className="rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Hero Temperature Block */}
        <div className="lg:col-span-5 p-6 sm:p-7 bg-[#FAF8F4] dark:bg-[#101915] border-b lg:border-b-0 lg:border-r border-[#ECE7DC] dark:border-[#223029] flex flex-col justify-between gap-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#2D6A4F] dark:text-[#74C69D]">
                {t.weather.dataSourceLabel}
              </p>
              <h2 className="mt-1 text-xl font-semibold text-[#14281E] dark:text-[#F3F7F4] truncate">
                {formatLocationLabel(location)}
              </h2>
              <p className="text-xs text-[#647169] dark:text-[#96A69C] mt-0.5 font-mono-tabular">
                {t.weather.lastUpdated}: {formatClockTime(current.observed_time)} ({weather.timezone_abbreviation || weather.timezone})
              </p>
            </div>
            <div className="p-2.5 rounded-md border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] shrink-0">
              <WeatherConditionIcon icon={current.icon} className="w-8 h-8" />
            </div>
          </div>

          <div>
            <div className="flex items-baseline gap-3">
              <span
                data-testid="current-weather-temp"
                className="text-5xl sm:text-6xl font-semibold tracking-tight font-mono-tabular text-[#14281E] dark:text-[#F3F7F4]"
              >
                {current.temperature_c}°C
              </span>
              <span className="text-sm text-[#5E6B63] dark:text-[#96A69C] font-mono-tabular">
                {t.weather.feelsLike} {current.feels_like_c}°C
              </span>
            </div>
            <p className="mt-2 text-base font-medium text-[#1D2D25] dark:text-[#DFEAE3]">
              {conditionText}
            </p>
          </div>
        </div>

        {/* 8-Metric Atmospheric Grid */}
        <div className="lg:col-span-7 p-5 sm:p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {metrics.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="p-3.5 rounded-md border border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4]/70 dark:bg-[#111A16] flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-[#647169] dark:text-[#96A69C]">
                    {item.label}
                  </span>
                  <Icon className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#74C69D] shrink-0" aria-hidden="true" />
                </div>
                <p className="text-sm sm:text-base font-semibold font-mono-tabular text-[#14281E] dark:text-[#F3F7F4] break-words">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
