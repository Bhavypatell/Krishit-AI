import type { LanguageCode } from '../../shared/types.ts';
import type { TranslationDictionary } from '../translations/index.ts';
import { WeatherDashboard } from '../components/weather/WeatherDashboard.tsx';

interface WeatherInsightsPageProps {
  language: LanguageCode;
  t: TranslationDictionary;
}

export function WeatherInsightsPage({ language, t }: WeatherInsightsPageProps) {
  return <WeatherDashboard language={language} t={t} />;
}
