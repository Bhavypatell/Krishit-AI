import type { DailyWeatherPoint, LanguageCode } from '../../../shared/types.ts';
import { getLocalizedWeatherCondition } from '../../../shared/weatherIntelligence.ts';
import type { TranslationDictionary } from '../../translations/index.ts';
import { WeatherConditionIcon } from './WeatherConditionIcon.tsx';

interface WeeklyForecastProps {
  days: DailyWeatherPoint[];
  language: LanguageCode;
  t: TranslationDictionary;
}

function formatDayDate(isoDate: string, language: LanguageCode): { weekday: string; shortDate: string } {
  const locale = language === 'gu' ? 'gu-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return { weekday: isoDate, shortDate: '' };
  }
  return {
    weekday: parsed.toLocaleDateString(locale, { weekday: 'short' }),
    shortDate: parsed.toLocaleDateString(locale, { day: 'numeric', month: 'short' }),
  };
}

export function WeeklyForecast({ days, language, t }: WeeklyForecastProps) {
  return (
    <section
      aria-label={t.weather.weeklyTitle}
      data-testid="weekly-forecast-section"
      className="rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] overflow-hidden"
    >
      <div className="px-5 sm:px-6 py-4 border-b border-[#ECE7DC] dark:border-[#223029]">
        <h2 className="text-lg font-semibold text-[#14281E] dark:text-[#F3F7F4]">
          {t.weather.weeklyTitle}
        </h2>
        <p className="text-xs text-[#647169] dark:text-[#96A69C] mt-0.5">
          {t.weather.weeklySubtitle}
        </p>
      </div>

      {/* Desktop / Tablet Clean Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#ECE7DC] dark:border-[#223029] text-xs text-[#647169] dark:text-[#96A69C] bg-[#FAF8F4] dark:bg-[#111A16]">
              <th className="py-3 px-6 font-medium">{t.weather.dayColumn}</th>
              <th className="py-3 px-4 font-medium">{t.weather.conditionColumn}</th>
              <th className="py-3 px-4 font-medium">{t.weather.tempRangeColumn}</th>
              <th className="py-3 px-4 font-medium">{t.weather.rainChanceColumn}</th>
              <th className="py-3 px-4 font-medium">{t.weather.rainfallColumn}</th>
              <th className="py-3 px-6 font-medium text-right">{t.weather.windColumn}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECE7DC] dark:divide-[#223029] text-sm">
            {days.map((day, idx) => {
              const { weekday, shortDate } = formatDayDate(day.date, language);
              const condition = getLocalizedWeatherCondition(day.condition_localized, language);
              return (
                <tr
                  key={day.date}
                  className={idx === 0 ? 'bg-[#FAF8F4]/60 dark:bg-[#16221C]' : 'hover:bg-[#FAF8F4]/50 dark:hover:bg-[#18241E]'}
                >
                  <td className="py-3.5 px-6 whitespace-nowrap">
                    <span className="font-semibold text-[#14281E] dark:text-[#F3F7F4]">{weekday}</span>
                    <span className="ml-2 text-xs text-[#647169] dark:text-[#96A69C] font-mono-tabular">
                      {shortDate}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <WeatherConditionIcon icon={day.icon} className="w-4 h-4 shrink-0" />
                      <span className="text-[#2C3A33] dark:text-[#D5E1DA]">{condition}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-mono-tabular whitespace-nowrap">
                    <span className="text-[#5E6B63] dark:text-[#96A69C]">{day.temp_min_c}°</span>
                    <span className="mx-1.5 text-[#B4BCAE] dark:text-[#44544C]">/</span>
                    <span className="font-semibold text-[#14281E] dark:text-[#F3F7F4]">
                      {day.temp_max_c}°C
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono-tabular text-[#2D6A4F] dark:text-[#74C69D] whitespace-nowrap">
                    {day.rain_probability_max_percent !== null ? `${day.rain_probability_max_percent}%` : '—'}
                  </td>
                  <td className="py-3.5 px-4 font-mono-tabular text-[#3A4841] dark:text-[#C5D3CA] whitespace-nowrap">
                    {day.rainfall_sum_mm} mm
                  </td>
                  <td className="py-3.5 px-6 text-right font-mono-tabular text-[#4A5951] dark:text-[#B5C4BA] whitespace-nowrap">
                    {day.wind_speed_max_kmh} km/h
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Compact Rows */}
      <ul className="md:hidden divide-y divide-[#ECE7DC] dark:divide-[#223029]">
        {days.map((day) => {
          const { weekday, shortDate } = formatDayDate(day.date, language);
          const condition = getLocalizedWeatherCondition(day.condition_localized, language);
          return (
            <li key={day.date} className="p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <WeatherConditionIcon icon={day.icon} className="w-4 h-4 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#14281E] dark:text-[#F3F7F4]">
                      {weekday} · <span className="font-normal text-[#647169] dark:text-[#96A69C]">{shortDate}</span>
                    </p>
                    <p className="text-xs text-[#4A5951] dark:text-[#B5C4BA] truncate">{condition}</p>
                  </div>
                </div>
                <p className="text-sm font-mono-tabular whitespace-nowrap shrink-0">
                  <span className="text-[#5E6B63] dark:text-[#96A69C]">{day.temp_min_c}°</span>
                  <span className="mx-1 text-[#B4BCAE]">/</span>
                  <span className="font-semibold text-[#14281E] dark:text-[#F3F7F4]">
                    {day.temp_max_c}°C
                  </span>
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] font-mono-tabular text-[#5E6B63] dark:text-[#96A69C]">
                <span>
                  {t.weather.rainChanceColumn}:{' '}
                  <strong className="text-[#2D6A4F] dark:text-[#74C69D]">
                    {day.rain_probability_max_percent !== null ? `${day.rain_probability_max_percent}%` : '—'}
                  </strong>
                </span>
                <span>
                  {t.weather.rainfallColumn}: <strong className="text-[#18221D] dark:text-[#EEF2EF]">{day.rainfall_sum_mm} mm</strong>
                </span>
                <span className="text-right">
                  {day.wind_speed_max_kmh} km/h
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
