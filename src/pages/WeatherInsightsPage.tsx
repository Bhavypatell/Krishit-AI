import { useEffect, useState } from 'react';
import { CloudRain, CloudSun, Droplets, Info, Thermometer, Wind } from 'lucide-react';
import type { WeatherInsightData } from '../../shared/types.ts';
import type { TranslationDictionary } from '../translations/index.ts';
import { krishitApi } from '../services/api.ts';

interface WeatherInsightsPageProps {
  t: TranslationDictionary;
}

export function WeatherInsightsPage({ t }: WeatherInsightsPageProps) {
  const [weather, setWeather] = useState<WeatherInsightData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    krishitApi
      .getWeather()
      .then((data) => {
        if (active) setWeather(data);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load weather module.');
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#14281E] dark:text-[#F3F7F4]">
          {t.weather.pageTitle}
        </h1>
        <p className="mt-1.5 text-sm text-[#54635B] dark:text-[#A4B3AA]">
          {t.weather.pageSubtitle}
        </p>
      </div>

      {/* Explicit Demo State Banner */}
      <div
        role="note"
        className="p-4 rounded-lg border border-[#DFD4BE] dark:border-[#3D3524] bg-[#F8F3E8] dark:bg-[#1E1A12] flex items-start gap-3 text-xs text-[#54462A] dark:text-[#DFC896]"
      >
        <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-semibold text-[#3B301B] dark:text-[#F0DCAD]">
            {t.weather.demoBannerTitle}
          </p>
          <p className="mt-1 leading-relaxed">
            {weather?.disclaimer ||
              'Demo Mode: Weather readings shown are illustrative sample values, not live weather telemetry.'}
          </p>
        </div>
      </div>

      {error && (
        <div role="alert" className="p-4 rounded-md border border-[#D8B4A6] bg-[#FBF2EE] text-xs text-[#7D2E1D]">
          {error}
        </div>
      )}

      {weather && (
        <>
          <div className="text-xs text-[#647169] dark:text-[#96A69C]">
            Reference Station: <strong className="text-[#18221D] dark:text-[#EEF2EF]">{weather.location}</strong> ·{' '}
            <span>{weather.observed_at}</span>
          </div>

          {/* Weather Metrics Row */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="p-5 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
              <div className="flex items-center justify-between text-xs text-[#647169] dark:text-[#96A69C]">
                <span>{t.weather.temperature}</span>
                <Thermometer className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
              </div>
              <p className="mt-2.5 text-2xl font-semibold font-mono-tabular">
                {weather.temperature_c}°C
              </p>
            </div>

            <div className="p-5 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
              <div className="flex items-center justify-between text-xs text-[#647169] dark:text-[#96A69C]">
                <span>{t.weather.humidity}</span>
                <Droplets className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
              </div>
              <p className="mt-2.5 text-2xl font-semibold font-mono-tabular">
                {weather.humidity_percent}%
              </p>
            </div>

            <div className="p-5 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
              <div className="flex items-center justify-between text-xs text-[#647169] dark:text-[#96A69C]">
                <span>{t.weather.rainfall}</span>
                <CloudRain className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
              </div>
              <p className="mt-2.5 text-2xl font-semibold font-mono-tabular">
                {weather.rainfall_mm} mm
              </p>
            </div>

            <div className="p-5 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
              <div className="flex items-center justify-between text-xs text-[#647169] dark:text-[#96A69C]">
                <span>{t.weather.windSpeed}</span>
                <Wind className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" aria-hidden="true" />
              </div>
              <p className="mt-2.5 text-2xl font-semibold font-mono-tabular">
                {weather.wind_speed_kmh} km/h
              </p>
            </div>

            <div className="p-5 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
              <div className="flex items-center justify-between text-xs text-[#647169] dark:text-[#96A69C]">
                <span>{t.weather.condition}</span>
                <CloudSun className="w-4 h-4 text-[#C9972C]" aria-hidden="true" />
              </div>
              <p className="mt-2.5 text-sm font-semibold leading-snug">
                {weather.condition}
              </p>
            </div>
          </section>

          {/* Weather-Linked Guidance */}
          <section className="p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19]">
            <h2 className="text-lg font-semibold text-[#14281E] dark:text-[#F3F7F4] mb-4">
              {t.weather.guidanceTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {weather.farming_guidance.map((item, idx) => (
                <div
                  key={idx}
                  className="pt-3 border-t border-[#ECE7DC] dark:border-[#223029] first:border-t-0 md:first:border-t"
                >
                  <p className="text-xs font-medium text-[#2D6A4F] dark:text-[#74C69D]">
                    {item.category}
                  </p>
                  <h3 className="text-sm font-semibold text-[#18221D] dark:text-[#EEF2EF] mt-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4A5951] dark:text-[#B5C4BA] mt-1.5 leading-relaxed">
                    {item.advice}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Future Weather API Integration Placeholder */}
          <section className="p-6 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#F4F0E8] dark:bg-[#131C18]">
            <h2 className="text-base font-semibold text-[#14281E] dark:text-[#F3F7F4]">
              {t.weather.configTitle}
            </h2>
            <p className="mt-2 text-xs text-[#4A5951] dark:text-[#B5C4BA] leading-relaxed max-w-3xl">
              {t.weather.configBody}
            </p>
            <div className="mt-3 font-mono-tabular text-xs text-[#2E3C35] dark:text-[#C5D3CA] bg-[#FFFFFF] dark:bg-[#0E1512] border border-[#DCD5C8] dark:border-[#24322B] rounded px-3.5 py-2.5 overflow-x-auto">
              WEATHER_API_KEY=&lt;your-weather-provider-key&gt; &nbsp;|&nbsp; WEATHER_DEFAULT_CITY=Anand,IN
            </div>
          </section>
        </>
      )}
    </div>
  );
}
