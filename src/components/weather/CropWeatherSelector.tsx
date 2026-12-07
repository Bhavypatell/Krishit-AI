import { useMemo } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CloudRain,
  Droplets,
  Eye,
  Info,
  Sprout,
} from 'lucide-react';
import type { LanguageCode, LiveWeatherPayload, WeatherCropId } from '../../../shared/types.ts';
import {
  generateCropWeatherAdvisory,
  WEATHER_CROP_IDS,
} from '../../../shared/weatherIntelligence.ts';
import {
  getCropLocalizedName,
  type TranslationDictionary,
} from '../../translations/index.ts';

interface CropWeatherSelectorProps {
  weather: LiveWeatherPayload;
  selectedCrop: WeatherCropId;
  onSelectCrop: (cropId: WeatherCropId) => void;
  language: LanguageCode;
  t: TranslationDictionary;
}

export function CropWeatherSelector({
  weather,
  selectedCrop,
  onSelectCrop,
  language,
  t,
}: CropWeatherSelectorProps) {
  const advisory = useMemo(
    () =>
      generateCropWeatherAdvisory(
        selectedCrop,
        weather.current,
        weather.hourly_24h,
        weather.daily_7d,
        weather.modeled_soil
      ),
    [selectedCrop, weather]
  );

  const statusTone =
    advisory.suitability_status === 'Environmental Stress Alert'
      ? 'text-[#9A4216] dark:text-[#E59B6B]'
      : advisory.suitability_status === 'Watch Conditions'
        ? 'text-[#9A6316] dark:text-[#E2B25E]'
        : 'text-[#2D6A4F] dark:text-[#74C69D]';

  return (
    <section
      aria-label={t.weather.cropSelectorTitle}
      data-testid="crop-weather-selector-section"
      className="p-5 sm:p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] space-y-5"
    >
      {/* Header & Crop Selection Controls */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-[#ECE7DC] dark:border-[#223029] pb-4">
        <div>
          <h2 className="text-xl font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            {t.weather.cropSelectorTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#5E6B63] dark:text-[#96A69C] mt-0.5">
            {t.weather.cropSelectorSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs shrink-0">
          <Sprout className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
          <span className={`font-semibold ${statusTone}`} data-testid="crop-suitability-status">
            {advisory.suitability_status}
          </span>
        </div>
      </div>

      {/* 10-Crop Interactive Selector Grid */}
      <div role="radiogroup" aria-label={t.weather.selectCropLabel} className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {WEATHER_CROP_IDS.map((cropId) => {
          const active = cropId === selectedCrop;
          return (
            <button
              key={cropId}
              type="button"
              role="radio"
              aria-checked={active}
              data-testid={`weather-crop-btn-${cropId}`}
              onClick={() => onSelectCrop(cropId)}
              className={`px-3 py-2.5 rounded-md border text-xs sm:text-sm font-medium text-left transition-colors cursor-pointer truncate ${
                active
                  ? 'border-[#1B4332] dark:border-[#74C69D] bg-[#1B4332] dark:bg-[#2D6A4F] text-[#FAF8F4]'
                  : 'border-[#DCD5C8] dark:border-[#283830] bg-[#FAF8F4] dark:bg-[#101915] text-[#2C3A33] dark:text-[#D5E1DA] hover:bg-[#F1ECE1] dark:hover:bg-[#1A2822]'
              }`}
            >
              {getCropLocalizedName(cropId, language)}
            </button>
          );
        })}
      </div>

      {/* Threshold Reference Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-md border border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4] dark:bg-[#101915] text-xs">
        <div>
          <span className="text-[#647169] dark:text-[#96A69C] block">Optimal Temp</span>
          <span className="font-mono-tabular font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            {advisory.thresholds.optimal_temp_min_c}°C – {advisory.thresholds.optimal_temp_max_c}°C
          </span>
        </div>
        <div>
          <span className="text-[#647169] dark:text-[#96A69C] block">Heat / Cold Watch</span>
          <span className="font-mono-tabular font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            ≥{advisory.thresholds.heat_stress_c}°C / ≤{advisory.thresholds.cold_stress_c}°C
          </span>
        </div>
        <div>
          <span className="text-[#647169] dark:text-[#96A69C] block">Humidity Watch</span>
          <span className="font-mono-tabular font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            ≥{advisory.thresholds.fungal_humidity_watch_percent}% RH
          </span>
        </div>
        <div>
          <span className="text-[#647169] dark:text-[#96A69C] block">Waterlogging Sensitivity</span>
          <span className="font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            {advisory.thresholds.waterlogging_sensitivity} ({advisory.thresholds.heavy_rain_24h_mm} mm/24h)
          </span>
        </div>
      </div>

      {/* 5 Structured Crop Advisory Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-md border border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4]/50 dark:bg-[#111A16] space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F] dark:text-[#74C69D] flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.weather.suitabilityObservations}</span>
          </h3>
          <ul className="space-y-1.5 text-sm text-[#2C3A33] dark:text-[#D5E1DA]">
            {advisory.suitability_observations.map((line) => (
              <li key={line} className="leading-relaxed">
                {line}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-md border border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4]/50 dark:bg-[#111A16] space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#9A6316] dark:text-[#E2B25E] flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.weather.stressIndicators}</span>
          </h3>
          <ul className="space-y-1.5 text-sm text-[#2C3A33] dark:text-[#D5E1DA]">
            {advisory.stress_indicators.map((line) => (
              <li key={line} className="leading-relaxed">
                {line}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-md border border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4]/50 dark:bg-[#111A16] space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D] flex items-center gap-1.5">
            <CloudRain className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.weather.rainfallConsiderations}</span>
          </h3>
          <ul className="space-y-1.5 text-sm text-[#2C3A33] dark:text-[#D5E1DA]">
            {advisory.rainfall_considerations.map((line) => (
              <li key={line} className="leading-relaxed">
                {line}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-md border border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4]/50 dark:bg-[#111A16] space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D] flex items-center gap-1.5">
            <Droplets className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.weather.irrigationConsiderations}</span>
          </h3>
          <ul className="space-y-1.5 text-sm text-[#2C3A33] dark:text-[#D5E1DA]">
            {advisory.irrigation_considerations.map((line) => (
              <li key={line} className="leading-relaxed">
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Preventive Monitoring Suggestions */}
      <div className="p-4 rounded-md border border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4]/50 dark:bg-[#111A16] space-y-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D] flex items-center gap-1.5">
          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.weather.monitoringSuggestions}</span>
        </h3>
        <ul className="space-y-1.5 text-sm text-[#2C3A33] dark:text-[#D5E1DA]">
          {advisory.monitoring_suggestions.map((line) => (
            <li key={line} className="flex items-start gap-2 leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F] dark:bg-[#74C69D] mt-2 shrink-0" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Transparent Reference & Scientific Disclaimer */}
      <div className="flex items-start gap-2 text-xs text-[#647169] dark:text-[#96A69C] pt-1">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#7A6F63] dark:text-[#96A69C]" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="text-[#18221D] dark:text-[#EEF2EF]">{t.weather.thresholdsTitle}:</strong>{' '}
          {advisory.thresholds.reference_source}. {advisory.scientific_note}
        </p>
      </div>
    </section>
  );
}
