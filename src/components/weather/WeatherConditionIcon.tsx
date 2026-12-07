import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudRainWind,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from 'lucide-react';
import type { WeatherIconKey } from '../../../shared/types.ts';

interface WeatherConditionIconProps {
  icon: WeatherIconKey;
  className?: string;
}

export function WeatherConditionIcon({ icon, className = 'w-6 h-6' }: WeatherConditionIconProps) {
  switch (icon) {
    case 'sun':
      return <Sun className={`${className} text-[#B57B18] dark:text-[#E8BA5D]`} aria-hidden="true" />;
    case 'moon':
      return <Moon className={`${className} text-[#4C6459] dark:text-[#9FC0B0]`} aria-hidden="true" />;
    case 'partly-cloudy-day':
      return <CloudSun className={`${className} text-[#9E6E1E] dark:text-[#DFB664]`} aria-hidden="true" />;
    case 'partly-cloudy-night':
      return <CloudMoon className={`${className} text-[#5A7065] dark:text-[#A5BFB2]`} aria-hidden="true" />;
    case 'cloudy':
      return <Cloud className={`${className} text-[#64736A] dark:text-[#99ACA1]`} aria-hidden="true" />;
    case 'fog':
      return <CloudFog className={`${className} text-[#6E7A72] dark:text-[#A0B0A7]`} aria-hidden="true" />;
    case 'drizzle':
      return <CloudDrizzle className={`${className} text-[#2D6A4F] dark:text-[#74C69D]`} aria-hidden="true" />;
    case 'rain':
      return <CloudRain className={`${className} text-[#1F5C44] dark:text-[#74C69D]`} aria-hidden="true" />;
    case 'heavy-rain':
      return <CloudRainWind className={`${className} text-[#1B4332] dark:text-[#52B788]`} aria-hidden="true" />;
    case 'snow':
      return <CloudSnow className={`${className} text-[#4E6E75] dark:text-[#A0C4CE]`} aria-hidden="true" />;
    case 'thunderstorm':
      return <CloudLightning className={`${className} text-[#9A5518] dark:text-[#E5A358]`} aria-hidden="true" />;
    default:
      return <Cloud className={`${className} text-[#64736A] dark:text-[#99ACA1]`} aria-hidden="true" />;
  }
}
