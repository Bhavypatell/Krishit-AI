import { CloudRain } from 'lucide-react';
import type { HourlyWeatherPoint } from '../../../shared/types.ts';
import type { TranslationDictionary } from '../../translations/index.ts';
import { WeatherConditionIcon } from './WeatherConditionIcon.tsx';

interface HourlyForecastProps {
  hours: HourlyWeatherPoint[];
  t: TranslationDictionary;
}

function formatHourLabel(isoLocal: string, index: number, nowLabel: string): string {
  if (index === 0) return nowLabel;
  const match = isoLocal.match(/T(\d{2}):(\d{2})/);
  if (!match) return isoLocal;
  const hour = Number.parseInt(match[1], 10);
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12} ${suffix}`;
}

export function HourlyForecast({ hours, t }: HourlyForecastProps) {
  return (
    <section
      aria-label={t.weather.hourlyTitle}
      data-testid="hourly-forecast-section"
      className="p-5 sm:p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] min-w-0"
    >
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-[#14281E] dark:text-[#F3F7F4]">
          {t.weather.hourlyTitle}
        </h2>
        <p className="text-xs text-[#647169] dark:text-[#96A69C] mt-0.5">
          {t.weather.hourlySubtitle}
        </p>
      </div>

      <div className="overflow-x-auto pb-2 -mx-1 px-1">
        <div className="flex gap-2.5 w-max">
          {hours.map((point, index) => {
            const isNow = index === 0;
            const rainProb = point.rain_probability_percent;
            return (
              <div
                key={point.time}
                className={`w-[92px] shrink-0 p-3 rounded-md border flex flex-col items-center text-center gap-2 ${
                  isNow
                    ? 'border-[#1B4332] dark:border-[#74C69D] bg-[#F4F0E8] dark:bg-[#192821]'
                    : 'border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4] dark:bg-[#111A16]'
                }`}
              >
                <span className="text-xs font-medium font-mono-tabular text-[#4A5951] dark:text-[#B5C4BA]">
                  {formatHourLabel(point.time, index, t.weather.nowLabel)}
                </span>

                <WeatherConditionIcon icon={point.icon} className="w-5 h-5" />

                <span className="text-base font-semibold font-mono-tabular text-[#14281E] dark:text-[#F3F7F4]">
                  {point.temperature_c}°
                </span>

                <div className="w-full pt-1.5 border-t border-[#E6E0D4] dark:border-[#223029] space-y-0.5 text-[11px] font-mono-tabular">
                  <div className="flex items-center justify-center gap-1 text-[#2D6A4F] dark:text-[#74C69D]">
                    <CloudRain className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{rainProb !== null ? `${rainProb}%` : '—'}</span>
                  </div>
                  <p className="text-[#647169] dark:text-[#96A69C]">
                    {point.expected_rainfall_mm} mm
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
