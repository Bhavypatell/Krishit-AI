import {
  CloudRain,
  Droplets,
  Info,
  Sprout,
  Thermometer,
  Wind,
} from 'lucide-react';
import type {
  AgriculturalInsightCategory,
  AgriculturalWeatherInsightItem,
  ModeledSoilData,
} from '../../../shared/types.ts';
import type { TranslationDictionary } from '../../translations/index.ts';

interface AgriculturalWeatherInsightsProps {
  insights: AgriculturalWeatherInsightItem[];
  modeledSoil: ModeledSoilData;
  t: TranslationDictionary;
}

const CATEGORY_ICONS: Record<AgriculturalInsightCategory, typeof CloudRain> = {
  rainfall: CloudRain,
  temperature: Thermometer,
  humidity: Droplets,
  wind: Wind,
  soil: Sprout,
};

const SEVERITY_ACCENT: Record<AgriculturalWeatherInsightItem['severity'], string> = {
  info: 'text-[#2D6A4F] dark:text-[#74C69D]',
  watch: 'text-[#9A6316] dark:text-[#E2B25E]',
  advisory: 'text-[#9A4216] dark:text-[#E59B6B]',
};

const SEVERITY_LABEL: Record<AgriculturalWeatherInsightItem['severity'], string> = {
  info: 'Normal Window',
  watch: 'Field Watch',
  advisory: 'Active Advisory',
};

export function AgriculturalWeatherInsights({
  insights,
  modeledSoil,
  t,
}: AgriculturalWeatherInsightsProps) {
  return (
    <section
      aria-label={t.weather.insightsTitle}
      data-testid="agricultural-insights-section"
      className="space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold text-[#14281E] dark:text-[#F3F7F4]">
            {t.weather.insightsTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#5E6B63] dark:text-[#96A69C] mt-0.5">
            {t.weather.insightsSubtitle}
          </p>
        </div>

        {modeledSoil.available && (
          <div className="text-xs font-mono-tabular text-[#5E6B63] dark:text-[#96A69C] shrink-0">
            <span className="font-semibold text-[#18221D] dark:text-[#EEF2EF]">
              {t.weather.modeledSoilTitle}:
            </span>{' '}
            {modeledSoil.surface_temperature_0cm_c !== null
              ? `${modeledSoil.surface_temperature_0cm_c}°C`
              : '—'}{' '}
            ·{' '}
            {modeledSoil.surface_moisture_percent !== null
              ? `${modeledSoil.surface_moisture_percent}%`
              : '—'}{' '}
            <span className="font-sans text-[11px] text-[#7A6F63] dark:text-[#A4B3AA]">
              ({t.weather.modeledSoilBadge})
            </span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {insights.map((item, idx) => {
          const Icon = CATEGORY_ICONS[item.category];
          const spanFull = insights.length % 2 === 1 && idx === insights.length - 1;
          return (
            <article
              key={`${item.category}-${item.title}`}
              className={`p-5 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] flex flex-col justify-between gap-3.5 ${
                spanFull ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className="p-2 rounded-md border border-[#ECE7DC] dark:border-[#223029] bg-[#FAF8F4] dark:bg-[#101915] shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-[#1B4332] dark:text-[#74C69D]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="text-[11px] font-medium uppercase tracking-wider text-[#647169] dark:text-[#96A69C]">
                          {item.category}
                        </span>
                        <span className="text-[#C8C0B2] dark:text-[#33443C]">·</span>
                        <span className={`text-[11px] font-semibold ${SEVERITY_ACCENT[item.severity]}`}>
                          {SEVERITY_LABEL[item.severity]}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4] mt-0.5 leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-xs font-mono-tabular text-[#2D6A4F] dark:text-[#74C69D] bg-[#FAF8F4] dark:bg-[#101915] px-3 py-2 rounded-md border border-[#ECE7DC] dark:border-[#223029]">
                  {item.metric_summary}
                </p>

                <p className="text-sm text-[#3A4841] dark:text-[#C5D3CA] leading-relaxed">
                  {item.summary}
                </p>

                <ul className="space-y-1.5 text-xs sm:text-sm text-[#3A4841] dark:text-[#C5D3CA]">
                  {item.considerations.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F] dark:bg-[#74C69D] mt-1.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#ECE7DC] dark:border-[#223029] flex items-start gap-2 text-[11px] text-[#647169] dark:text-[#96A69C]">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#7A6F63] dark:text-[#96A69C]" aria-hidden="true" />
                <span className="leading-relaxed">{item.caveat}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
