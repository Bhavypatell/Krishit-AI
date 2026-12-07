import type {
  AgriculturalWeatherInsightItem,
  CropWeatherAdvisory,
  CropWeatherThresholds,
  CurrentWeatherData,
  DailyWeatherPoint,
  HourlyWeatherPoint,
  LanguageCode,
  LiveWeatherPayload,
  ModeledSoilData,
  WeatherContextForAssistant,
  WeatherCropId,
  WeatherIconKey,
} from './types.ts';

export interface WmoWeatherDescriptor {
  en: string;
  gu: string;
  hi: string;
  dayIcon: WeatherIconKey;
  nightIcon: WeatherIconKey;
}

export const WEATHER_CROP_IDS: WeatherCropId[] = [
  'tomato',
  'potato',
  'rice',
  'wheat',
  'cotton',
  'maize',
  'chilli',
  'groundnut',
  'soybean',
  'sugarcane',
];

/**
 * WMO Weather interpretation codes used by Open-Meteo.
 * Reference: https://open-meteo.com/en/docs (WMO Weather interpretation codes WW)
 */
const WMO_CODE_MAP: Record<number, WmoWeatherDescriptor> = {
  0: { en: 'Clear Sky', gu: 'સ્વચ્છ આકાશ', hi: 'साफ़ आसमान', dayIcon: 'sun', nightIcon: 'moon' },
  1: { en: 'Mainly Clear', gu: 'મુખ્યત્વે સ્વચ્છ', hi: 'मुख्यतः साफ़', dayIcon: 'sun', nightIcon: 'moon' },
  2: {
    en: 'Partly Cloudy',
    gu: 'આંશિક વાદળછાયું',
    hi: 'आंशिक रूप से बादल',
    dayIcon: 'partly-cloudy-day',
    nightIcon: 'partly-cloudy-night',
  },
  3: { en: 'Overcast', gu: 'ગાઢ વાદળછાયું', hi: 'घने बादल', dayIcon: 'cloudy', nightIcon: 'cloudy' },
  45: { en: 'Fog', gu: 'ધુમ્મસ', hi: 'कोहरा', dayIcon: 'fog', nightIcon: 'fog' },
  48: { en: 'Depositing Rime Fog', gu: 'ગાઢ ધુમ્મસ', hi: 'घना कोहरा', dayIcon: 'fog', nightIcon: 'fog' },
  51: { en: 'Light Drizzle', gu: 'હળવા ઝાપટાં', hi: 'हल्की बूंदाबांदी', dayIcon: 'drizzle', nightIcon: 'drizzle' },
  53: { en: 'Moderate Drizzle', gu: 'મધ્યમ ઝાપટાં', hi: 'मध्यम बूंदाबांदी', dayIcon: 'drizzle', nightIcon: 'drizzle' },
  55: { en: 'Dense Drizzle', gu: 'ભારે ઝાપટાં', hi: 'घनी बूंदाबांदी', dayIcon: 'drizzle', nightIcon: 'drizzle' },
  56: { en: 'Light Freezing Drizzle', gu: 'ઠંડા હળવા ઝાપટાં', hi: 'हल्की बर्फीली बूंदाबांदी', dayIcon: 'drizzle', nightIcon: 'drizzle' },
  57: { en: 'Dense Freezing Drizzle', gu: 'ઠંડા ભારે ઝાપટાં', hi: 'घनी बर्फीली बूंदाबांदी', dayIcon: 'drizzle', nightIcon: 'drizzle' },
  61: { en: 'Slight Rain', gu: 'હળવો વરસાદ', hi: 'हल्की बारिश', dayIcon: 'rain', nightIcon: 'rain' },
  63: { en: 'Moderate Rain', gu: 'મધ્યમ વરસાદ', hi: 'मध्यम बारिश', dayIcon: 'rain', nightIcon: 'rain' },
  65: { en: 'Heavy Rain', gu: 'ભારે વરસાદ', hi: 'भारी बारिश', dayIcon: 'heavy-rain', nightIcon: 'heavy-rain' },
  66: { en: 'Light Freezing Rain', gu: 'હળવો ઠંડો વરસાદ', hi: 'हल्की बर्फीली बारिश', dayIcon: 'rain', nightIcon: 'rain' },
  67: { en: 'Heavy Freezing Rain', gu: 'ભારે ઠંડો વરસાદ', hi: 'भारी बर्फीली बारिश', dayIcon: 'heavy-rain', nightIcon: 'heavy-rain' },
  71: { en: 'Slight Snowfall', gu: 'હળવી હિમવર્ષા', hi: 'हल्की बर्फबारी', dayIcon: 'snow', nightIcon: 'snow' },
  73: { en: 'Moderate Snowfall', gu: 'મધ્યમ હિમવર્ષા', hi: 'मध्यम बर्फबारी', dayIcon: 'snow', nightIcon: 'snow' },
  75: { en: 'Heavy Snowfall', gu: 'ભારે હિમવર્ષા', hi: 'भारी बर्फबारी', dayIcon: 'snow', nightIcon: 'snow' },
  77: { en: 'Snow Grains', gu: 'બરફના કણો', hi: 'बर्फ के कण', dayIcon: 'snow', nightIcon: 'snow' },
  80: { en: 'Slight Rain Showers', gu: 'વરસાદના હળવા ઝાપટાં', hi: 'हल्की बौछारें', dayIcon: 'rain', nightIcon: 'rain' },
  81: { en: 'Moderate Rain Showers', gu: 'મધ્યમ વરસાદી ઝાપટાં', hi: 'मध्यम बौछारें', dayIcon: 'rain', nightIcon: 'rain' },
  82: { en: 'Violent Rain Showers', gu: 'ધોધમાર વરસાદી ઝાપટાં', hi: 'तेज़ मूसलाधार बौछारें', dayIcon: 'heavy-rain', nightIcon: 'heavy-rain' },
  85: { en: 'Slight Snow Showers', gu: 'હળવા બરફના ઝાપટાં', hi: 'हल्की हिम बौछारें', dayIcon: 'snow', nightIcon: 'snow' },
  86: { en: 'Heavy Snow Showers', gu: 'ભારે બરફના ઝાપટાં', hi: 'भारी हिम बौछारें', dayIcon: 'snow', nightIcon: 'snow' },
  95: { en: 'Thunderstorm', gu: 'ગાજવીજ સાથે વરસાદ', hi: 'गरज के साथ तूफ़ान', dayIcon: 'thunderstorm', nightIcon: 'thunderstorm' },
  96: { en: 'Thunderstorm with Slight Hail', gu: 'ગાજવીજ અને હળવા કરા', hi: 'गरज और हल्के ओले', dayIcon: 'thunderstorm', nightIcon: 'thunderstorm' },
  99: { en: 'Thunderstorm with Heavy Hail', gu: 'ગાજવીજ અને ભારે કરા', hi: 'गरज और भारी ओले', dayIcon: 'thunderstorm', nightIcon: 'thunderstorm' },
};

export function decodeWmoWeatherCode(
  code: number,
  isDay = true
): {
  label: string;
  localized: { en: string; gu: string; hi: string };
  icon: WeatherIconKey;
} {
  const entry = WMO_CODE_MAP[code] ?? {
    en: `Weather Code ${code}`,
    gu: `હવામાન કોડ ${code}`,
    hi: `मौसम कोड ${code}`,
    dayIcon: 'cloudy' as WeatherIconKey,
    nightIcon: 'cloudy' as WeatherIconKey,
  };
  return {
    label: entry.en,
    localized: { en: entry.en, gu: entry.gu, hi: entry.hi },
    icon: isDay ? entry.dayIcon : entry.nightIcon,
  };
}

export function windDegreesToCardinal(degrees: number): string {
  if (!Number.isFinite(degrees)) return 'N/A';
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const normalized = ((degrees % 360) + 360) % 360;
  const index = Math.round(normalized / 45) % 8;
  return directions[index];
}

/**
 * Transparent, configurable agronomic weather thresholds sourced from ICAR and FAO crop ecology guidelines.
 * These are environmental stress/monitoring ranges — NEVER exact disease probability calculators.
 */
export const CROP_WEATHER_THRESHOLDS: Record<WeatherCropId, CropWeatherThresholds> = {
  tomato: {
    crop_id: 'tomato',
    crop_name: 'Tomato',
    optimal_temp_min_c: 18,
    optimal_temp_max_c: 29,
    heat_stress_c: 35,
    cold_stress_c: 10,
    fungal_humidity_watch_percent: 78,
    heavy_rain_24h_mm: 20,
    waterlogging_sensitivity: 'High',
    reference_source: 'ICAR-IIHR Bengaluru & FAO Tomato Crop Ecology Guidelines',
  },
  potato: {
    crop_id: 'potato',
    crop_name: 'Potato',
    optimal_temp_min_c: 15,
    optimal_temp_max_c: 24,
    heat_stress_c: 30,
    cold_stress_c: 4,
    fungal_humidity_watch_percent: 80,
    heavy_rain_24h_mm: 18,
    waterlogging_sensitivity: 'High',
    reference_source: 'ICAR-CPRI Shimla Potato Production Manual',
  },
  rice: {
    crop_id: 'rice',
    crop_name: 'Rice',
    optimal_temp_min_c: 20,
    optimal_temp_max_c: 35,
    heat_stress_c: 38,
    cold_stress_c: 15,
    fungal_humidity_watch_percent: 85,
    heavy_rain_24h_mm: 45,
    waterlogging_sensitivity: 'Low',
    reference_source: 'ICAR-NRRI Cuttack & IRRI Rice Knowledge Bank',
  },
  wheat: {
    crop_id: 'wheat',
    crop_name: 'Wheat',
    optimal_temp_min_c: 12,
    optimal_temp_max_c: 25,
    heat_stress_c: 32,
    cold_stress_c: 4,
    fungal_humidity_watch_percent: 75,
    heavy_rain_24h_mm: 20,
    waterlogging_sensitivity: 'Moderate',
    reference_source: 'ICAR-IIWBR Karnal Wheat Crop Production Guide',
  },
  cotton: {
    crop_id: 'cotton',
    crop_name: 'Cotton',
    optimal_temp_min_c: 21,
    optimal_temp_max_c: 35,
    heat_stress_c: 40,
    cold_stress_c: 15,
    fungal_humidity_watch_percent: 80,
    heavy_rain_24h_mm: 25,
    waterlogging_sensitivity: 'High',
    reference_source: 'ICAR-CICR Nagpur Cotton Agronomy Reference',
  },
  maize: {
    crop_id: 'maize',
    crop_name: 'Maize',
    optimal_temp_min_c: 18,
    optimal_temp_max_c: 32,
    heat_stress_c: 37,
    cold_stress_c: 10,
    fungal_humidity_watch_percent: 80,
    heavy_rain_24h_mm: 25,
    waterlogging_sensitivity: 'High',
    reference_source: 'ICAR-IIMR Ludhiana & FAO Maize Water/Climate Guide',
  },
  chilli: {
    crop_id: 'chilli',
    crop_name: 'Chilli',
    optimal_temp_min_c: 20,
    optimal_temp_max_c: 32,
    heat_stress_c: 36,
    cold_stress_c: 12,
    fungal_humidity_watch_percent: 78,
    heavy_rain_24h_mm: 20,
    waterlogging_sensitivity: 'High',
    reference_source: 'ICAR-IIVR Varanasi Chilli Cultivation Reference',
  },
  groundnut: {
    crop_id: 'groundnut',
    crop_name: 'Groundnut',
    optimal_temp_min_c: 22,
    optimal_temp_max_c: 33,
    heat_stress_c: 38,
    cold_stress_c: 14,
    fungal_humidity_watch_percent: 80,
    heavy_rain_24h_mm: 25,
    waterlogging_sensitivity: 'High',
    reference_source: 'ICAR-DGR Junagadh Groundnut Agronomy Guidelines',
  },
  soybean: {
    crop_id: 'soybean',
    crop_name: 'Soybean',
    optimal_temp_min_c: 20,
    optimal_temp_max_c: 32,
    heat_stress_c: 36,
    cold_stress_c: 12,
    fungal_humidity_watch_percent: 80,
    heavy_rain_24h_mm: 25,
    waterlogging_sensitivity: 'High',
    reference_source: 'ICAR-IISR Indore Soybean Crop Advisory Reference',
  },
  sugarcane: {
    crop_id: 'sugarcane',
    crop_name: 'Sugarcane',
    optimal_temp_min_c: 20,
    optimal_temp_max_c: 35,
    heat_stress_c: 42,
    cold_stress_c: 10,
    fungal_humidity_watch_percent: 82,
    heavy_rain_24h_mm: 40,
    waterlogging_sensitivity: 'Moderate',
    reference_source: 'ICAR-SBI Coimbatore & IISR Lucknow Sugarcane Guide',
  },
};

export interface RawOpenMeteoForecast {
  latitude?: number;
  longitude?: number;
  timezone?: string;
  timezone_abbreviation?: string;
  current?: {
    time?: string;
    temperature_2m?: number;
    apparent_temperature?: number;
    relative_humidity_2m?: number;
    precipitation?: number;
    rain?: number;
    weather_code?: number;
    cloud_cover?: number;
    wind_speed_10m?: number;
    wind_direction_10m?: number;
    is_day?: number;
  };
  hourly?: {
    time?: string[];
    temperature_2m?: Array<number | null>;
    relative_humidity_2m?: Array<number | null>;
    precipitation_probability?: Array<number | null>;
    precipitation?: Array<number | null>;
    rain?: Array<number | null>;
    weather_code?: Array<number | null>;
    wind_speed_10m?: Array<number | null>;
    uv_index?: Array<number | null>;
    soil_temperature_0cm?: Array<number | null>;
    soil_moisture_0_to_1cm?: Array<number | null>;
  };
  daily?: {
    time?: string[];
    weather_code?: Array<number | null>;
    temperature_2m_max?: Array<number | null>;
    temperature_2m_min?: Array<number | null>;
    sunrise?: Array<string | null>;
    sunset?: Array<string | null>;
    uv_index_max?: Array<number | null>;
    precipitation_sum?: Array<number | null>;
    precipitation_probability_max?: Array<number | null>;
    wind_speed_10m_max?: Array<number | null>;
  };
}

export function validateOpenMeteoForecastResponse(
  raw: unknown
): { valid: true; data: RawOpenMeteoForecast } | { valid: false; code: string; message: string } {
  if (!raw || typeof raw !== 'object') {
    return {
      valid: false,
      code: 'WEATHER_EMPTY_RESPONSE',
      message: 'Open-Meteo returned an empty or unreadable weather payload.',
    };
  }

  const payload = raw as RawOpenMeteoForecast;
  if (!payload.current || !payload.hourly || !payload.daily) {
    return {
      valid: false,
      code: 'WEATHER_MISSING_VARIABLES',
      message: 'Required weather sections (current, hourly, or daily) were missing from the API response.',
    };
  }

  const c = payload.current;
  const requiredCurrentNumbers = [
    c.temperature_2m,
    c.apparent_temperature,
    c.relative_humidity_2m,
    c.wind_speed_10m,
    c.weather_code,
  ];
  if (
    typeof c.time !== 'string' ||
    requiredCurrentNumbers.some((v) => typeof v !== 'number' || !Number.isFinite(v))
  ) {
    return {
      valid: false,
      code: 'WEATHER_MISSING_VARIABLES',
      message: 'Essential current weather variables (temperature, humidity, wind, or condition) were missing.',
    };
  }

  if (
    !Array.isArray(payload.hourly.time) ||
    payload.hourly.time.length < 24 ||
    !Array.isArray(payload.hourly.temperature_2m) ||
    !Array.isArray(payload.hourly.weather_code)
  ) {
    return {
      valid: false,
      code: 'WEATHER_MISSING_VARIABLES',
      message: 'Hourly forecast arrays from Open-Meteo were incomplete.',
    };
  }

  if (
    !Array.isArray(payload.daily.time) ||
    payload.daily.time.length < 7 ||
    !Array.isArray(payload.daily.temperature_2m_max) ||
    !Array.isArray(payload.daily.temperature_2m_min)
  ) {
    return {
      valid: false,
      code: 'WEATHER_MISSING_VARIABLES',
      message: '7-day forecast arrays from Open-Meteo were incomplete.',
    };
  }

  return { valid: true, data: payload };
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

/**
 * Generates rule-based agricultural weather insights from ACTUAL live weather variables.
 * Never fabricates data, never claims humidity confirms a disease, and never outputs pesticide spraying dosages.
 */
export function generateAgriculturalInsights(
  current: CurrentWeatherData,
  hourly24h: HourlyWeatherPoint[],
  daily7d: DailyWeatherPoint[],
  modeledSoil: ModeledSoilData
): AgriculturalWeatherInsightItem[] {
  const insights: AgriculturalWeatherInsightItem[] = [];

  // 1. Rainfall & Irrigation Scheduling Analysis
  const next24hRainMm = round1(
    hourly24h.reduce((sum, h) => sum + (Number.isFinite(h.expected_rainfall_mm) ? h.expected_rainfall_mm : 0), 0)
  );
  const rainProbs = hourly24h
    .map((h) => h.rain_probability_percent)
    .filter((v): v is number => typeof v === 'number' && Number.isFinite(v));
  const maxRainProb24h = rainProbs.length > 0 ? Math.max(...rainProbs) : null;
  const rainDaysNext7 = daily7d.filter((d) => d.rainfall_sum_mm >= 1 || (d.rain_probability_max_percent ?? 0) >= 50).length;
  const total7DayRainMm = round1(daily7d.reduce((sum, d) => sum + d.rainfall_sum_mm, 0));

  if (next24hRainMm >= 15 || (maxRainProb24h !== null && maxRainProb24h >= 70 && next24hRainMm >= 5)) {
    insights.push({
      category: 'rainfall',
      severity: 'advisory',
      title: 'Notable Rainfall Expected in Next 24 Hours',
      metric_summary: `${next24hRainMm} mm expected (peak chance ${maxRainProb24h ?? 'N/A'}%) · 7-day total ${total7DayRainMm} mm`,
      summary:
        'Forecast models indicate meaningful rainfall over the next 24 hours. Review irrigation schedules and field drainage channels before rain arrives.',
      considerations: [
        'Consider pausing or delaying scheduled surface/drip irrigation until actual field rainfall is verified.',
        'Clear bund outlets and drainage furrows in low-lying vegetable or pulse beds to reduce standing water.',
        'Avoid working wet canopies immediately after showers to limit soil compaction and mechanical leaf splash.',
      ],
      caveat:
        'Rainfall forecasts are atmospheric estimates and local amounts can change rapidly; verify actual rain gauges in your field before skipping critical irrigation.',
    });
  } else if (next24hRainMm >= 1 || (maxRainProb24h !== null && maxRainProb24h >= 40)) {
    insights.push({
      category: 'rainfall',
      severity: 'watch',
      title: 'Light or Scattered Rainfall Possible',
      metric_summary: `${next24hRainMm} mm expected (peak chance ${maxRainProb24h ?? 'N/A'}%) · ${rainDaysNext7} wet day(s) in 7-day outlook`,
      summary:
        'Light or passing showers are possible within the next 24 hours. Monitor local sky conditions before timing irrigation or harvest operations.',
      considerations: [
        'Light showers under 5 mm rarely satisfy full root-zone crop water demand; check top-soil moisture manually before altering irrigation.',
        'Protect freshly harvested produce or drying grain from unexpected brief showers.',
      ],
      caveat:
        'Short-term precipitation probabilities can shift across nearby villages; treat forecasts as planning guidance rather than guaranteed rainfall.',
    });
  } else {
    insights.push({
      category: 'rainfall',
      severity: 'info',
      title: 'Low Near-Term Rainfall Expectation',
      metric_summary: `${next24hRainMm} mm expected in 24h (peak chance ${maxRainProb24h ?? 0}%) · 7-day total ${total7DayRainMm} mm`,
      summary:
        'Little to no measurable rainfall is currently forecast over the next 24 hours. Plan regular root-zone irrigation based on crop stage and field soil moisture.',
      considerations: [
        'Irrigate early in the morning to minimize evaporation losses and keep foliage dry before nightfall.',
        'Use organic mulching around vegetable and orchard basins during dry spells to conserve root-zone moisture.',
      ],
      caveat:
        'Forecasts beyond 48–72 hours carry increasing uncertainty; recheck daily updates before locking in multi-day field schedules.',
    });
  }

  // 2. Temperature & Heat/Cold Stress Analysis
  const next24hTemps = hourly24h.map((h) => h.temperature_c);
  const maxTemp24h = next24hTemps.length > 0 ? round1(Math.max(...next24hTemps)) : current.temperature_c;
  const minTemp24h = next24hTemps.length > 0 ? round1(Math.min(...next24hTemps)) : current.temperature_c;

  if (maxTemp24h >= 38) {
    insights.push({
      category: 'temperature',
      severity: 'advisory',
      title: 'High Heat Stress Conditions Forecast',
      metric_summary: `Now ${current.temperature_c}°C (feels ${current.feels_like_c}°C) · 24h range ${minTemp24h}°C to ${maxTemp24h}°C`,
      summary:
        'Peak temperatures are forecast to reach 38°C or higher, which can elevate transpiration demand and cause flower drop or leaf wilting in heat-sensitive crops.',
      considerations: [
        'Schedule irrigation during early morning or cooler evening hours rather than midday heat.',
        'Check nursery seedlings and flowering vegetables for temporary midday wilting and use shade nets or mulch where feasible.',
        'Avoid transplanting tender seedlings during peak afternoon heat.',
      ],
      caveat:
        'Actual canopy and soil-surface temperatures can differ from standard 2-meter weather station estimates depending on crop cover and irrigation status.',
    });
  } else if (minTemp24h <= 8) {
    insights.push({
      category: 'temperature',
      severity: 'advisory',
      title: 'Cool / Low-Temperature Stress Watch',
      metric_summary: `Now ${current.temperature_c}°C · 24h range ${minTemp24h}°C to ${maxTemp24h}°C`,
      summary:
        'Overnight temperatures are forecast to dip to 8°C or lower, which can slow growth or injure warm-season vegetables and young nurseries.',
      considerations: [
        'Protect sensitive nurseries (tomato, chilli, cucurbits) with low tunnels or overnight covers if temperatures approach 5°C.',
        'Light late-afternoon irrigation can modestly buffer soil heat loss during cold, clear nights.',
      ],
      caveat:
        'Low-lying fields and open valleys can experience temperatures 1–3°C cooler than grid-level forecasts at dawn.',
    });
  } else if (maxTemp24h >= 33) {
    insights.push({
      category: 'temperature',
      severity: 'watch',
      title: 'Warm Daytime Conditions',
      metric_summary: `Now ${current.temperature_c}°C (feels ${current.feels_like_c}°C) · 24h range ${minTemp24h}°C to ${maxTemp24h}°C`,
      summary:
        'Warm afternoon conditions increase crop evapotranspiration. Cool-season crops (such as potato or wheat in grain-filling stage) may benefit from closer moisture checks.',
      considerations: [
        'Monitor root-zone moisture on sandy or shallow soils where afternoon drying occurs faster.',
        'Perform pruning, transplanting, and field scouting during cooler morning hours.',
      ],
      caveat:
        'Crop temperature sensitivity varies by cultivar and growth stage (flowering and tuber bulking are typically most sensitive).',
    });
  } else {
    insights.push({
      category: 'temperature',
      severity: 'info',
      title: 'Moderate Temperature Window',
      metric_summary: `Now ${current.temperature_c}°C (feels ${current.feels_like_c}°C) · 24h range ${minTemp24h}°C to ${maxTemp24h}°C`,
      summary:
        'Ambient temperatures stay within a moderate range across the next 24 hours, generally comfortable for routine field operations and most standing crops.',
      considerations: [
        'Good thermal window for routine crop scouting, staking, weeding, and nutrient side-dressing according to crop stage.',
      ],
      caveat:
        'Check crop-specific optimal ranges in the Crop Weather Selector below, as cool-season and warm-season crops differ.',
    });
  }

  // 3. Humidity & Fungal Environment Watch (Explicitly stating humidity != confirmed disease)
  const highHumidityHours = hourly24h.filter(
    (h) => typeof h.relative_humidity_percent === 'number' && h.relative_humidity_percent >= 80
  ).length;
  const maxHumidity24h = Math.max(
    current.relative_humidity_percent,
    ...hourly24h
      .map((h) => h.relative_humidity_percent)
      .filter((v): v is number => typeof v === 'number' && Number.isFinite(v))
  );

  if (current.relative_humidity_percent >= 80 || highHumidityHours >= 6) {
    insights.push({
      category: 'humidity',
      severity: 'advisory',
      title: 'Prolonged High Humidity — Foliar Scouting Recommended',
      metric_summary: `Now ${current.relative_humidity_percent}% RH · ${highHumidityHours} of next 24 hrs ≥ 80% RH (peak ${maxHumidity24h}%)`,
      summary:
        'Extended high relative humidity slows leaf drying and can create environmental conditions favourable for fungal or oomycete leaf diseases (such as blights, leaf spots, or mildews) if inoculum is present.',
      considerations: [
        'Inspect lower and inner canopy leaves during morning scouting for early spots, water-soaked lesions, or mold growth.',
        'Prefer morning root-zone irrigation instead of evening overhead watering so leaves dry faster.',
        'Maintain good row ventilation and remove heavily shaded, senescent lower leaves where agronomically recommended.',
      ],
      caveat:
        'Important: High humidity alone NEVER confirms a plant disease. Confirm any visible symptoms with leaf inspection or your local Krishi Vigyan Kendra (KVK) before taking crop protection action.',
    });
  } else if (current.relative_humidity_percent >= 65 || highHumidityHours >= 2) {
    insights.push({
      category: 'humidity',
      severity: 'watch',
      title: 'Moderate-to-Elevated Humidity Periods',
      metric_summary: `Now ${current.relative_humidity_percent}% RH · ${highHumidityHours} of next 24 hrs ≥ 80% RH (peak ${maxHumidity24h}%)`,
      summary:
        'Humidity rises moderately during parts of the 24-hour cycle (typically overnight or near dawn), which may cause brief morning dew on dense canopies.',
      considerations: [
        'Wait for morning dew to dry before entering dense vegetable rows for pruning or harvesting.',
        'Keep polyhouse or greenhouse side vents open during calm, humid mornings to encourage airflow.',
      ],
      caveat:
        'Humidity readings represent ambient air conditions and do not by themselves diagnose crop infection.',
    });
  } else {
    insights.push({
      category: 'humidity',
      severity: 'info',
      title: 'Low-to-Moderate Relative Humidity',
      metric_summary: `Now ${current.relative_humidity_percent}% RH · Peak next 24h ${maxHumidity24h}% RH`,
      summary:
        'Drier ambient air helps foliage dry quickly and reduces prolonged leaf-wetness periods, though rapid moisture loss from soil and leaves should be watched if paired with warmth.',
      considerations: [
        'Watch for dry-weather pests such as mites or thrips during extended warm, dry spells.',
        'Verify root-zone moisture on shallow-rooted crops as dry air increases transpiration.',
      ],
      caveat:
        'Dry conditions do not eliminate all crop diseases (for example, powdery mildews can still develop in moderate humidity); continue routine weekly scouting.',
    });
  }

  // 4. Wind & Field Operations Analysis (NO unsupported pesticide spraying instructions)
  const maxWind24h = round1(
    Math.max(
      current.wind_speed_kmh,
      ...hourly24h
        .map((h) => h.wind_speed_kmh)
        .filter((v): v is number => typeof v === 'number' && Number.isFinite(v))
    )
  );

  if (maxWind24h >= 25) {
    insights.push({
      category: 'wind',
      severity: 'advisory',
      title: 'Breezy to Strong Winds Expected',
      metric_summary: `Now ${current.wind_speed_kmh} km/h (${current.wind_direction_cardinal}) · 24h peak ${maxWind24h} km/h`,
      summary:
        'Elevated wind speeds can distort sprinkler irrigation distribution, dry out surface soil faster, and stress tall or trellised crops.',
      considerations: [
        'Check stakes, trellises, shade-net anchors, and banana/maize/sugarcane supports in exposed plots.',
        'Prefer drip or furrow irrigation over overhead sprinklers during windy periods to avoid uneven water distribution.',
        'Avoid non-essential field operations sensitive to wind drift; consult a qualified KVK advisor or product label guidelines before any crop protection activity.',
      ],
      caveat:
        'Krishit AI does not provide pesticide-spraying schedules or chemical application instructions. Local wind gusts near tree lines or open ridges may exceed hourly averages.',
    });
  } else if (maxWind24h >= 15) {
    insights.push({
      category: 'wind',
      severity: 'watch',
      title: 'Moderate Breeze Across Field Hours',
      metric_summary: `Now ${current.wind_speed_kmh} km/h (${current.wind_direction_cardinal}) · 24h peak ${maxWind24h} km/h`,
      summary:
        'Moderate winds aid canopy ventilation and reduce stagnant humidity, though sprinkler uniformity can drop slightly during peak afternoon breezes.',
      considerations: [
        'Run overhead sprinklers during calmer early-morning windows if wind picks up in the afternoon.',
        'Moderate airflow helps dry dew quickly after sunrise.',
      ],
      caveat:
        'Hourly model wind speeds represent 10-meter open-terrain averages and may vary with local shelterbelts.',
    });
  } else {
    insights.push({
      category: 'wind',
      severity: 'info',
      title: 'Calm to Light Wind Conditions',
      metric_summary: `Now ${current.wind_speed_kmh} km/h (${current.wind_direction_cardinal}) · 24h peak ${maxWind24h} km/h`,
      summary:
        'Light winds allow uniform sprinkler/micro-irrigation coverage and low mechanical stress on trellised crops.',
      considerations: [
        'Good airflow conditions for routine irrigation and canopy inspection; in dense protected structures, ensure passive vents are open if humidity rises.',
      ],
      caveat:
        'Calm nights with high humidity can promote heavier morning dew deposition on exposed leaves.',
    });
  }

  // 5. Modeled Soil Conditions (Explicitly marked as Open-Meteo model estimate, NOT field sensor!)
  if (modeledSoil.available) {
    const soilTempText =
      modeledSoil.surface_temperature_0cm_c !== null
        ? `${modeledSoil.surface_temperature_0cm_c}°C surface temp`
        : 'Surface temp unavailable';
    const soilMoistureText =
      modeledSoil.surface_moisture_percent !== null
        ? `${modeledSoil.surface_moisture_percent}% volumetric moisture (0–1 cm)`
        : 'Surface moisture unavailable';

    const soilConsiderations: string[] = [
      'Always verify actual root-zone moisture at 10–15 cm depth by hand-feel or a local soil moisture probe before irrigating.',
    ];
    let severity: 'info' | 'watch' | 'advisory' = 'info';

    if (modeledSoil.surface_temperature_0cm_c !== null && modeledSoil.surface_temperature_0cm_c >= 38) {
      severity = 'watch';
      soilConsiderations.unshift(
        'Modeled surface soil temperature is high; mulching can help insulate shallow roots and newly sown seedbeds.'
      );
    }
    if (modeledSoil.surface_moisture_percent !== null && modeledSoil.surface_moisture_percent < 14) {
      severity = 'watch';
      soilConsiderations.unshift(
        'Modeled top-1 cm soil moisture estimate is low; inspect field soil below the dry crust, as deeper layers may still hold moisture depending on irrigation.'
      );
    } else if (modeledSoil.surface_moisture_percent !== null && modeledSoil.surface_moisture_percent >= 38) {
      severity = 'watch';
      soilConsiderations.unshift(
        'Modeled surface moisture estimate is elevated; avoid heavy machinery traffic if field soil feels sticky or saturated.'
      );
    }

    insights.push({
      category: 'soil',
      severity,
      title: 'Modeled Surface Soil Conditions (Not a Field Sensor)',
      metric_summary: `${soilTempText} · ${soilMoistureText}`,
      summary:
        'Open-Meteo provides atmospheric land-surface model estimates for top-layer soil temperature (0 cm) and moisture (0–1 cm). These estimates do NOT account for your local irrigation, mulching, or soil texture.',
      considerations: soilConsiderations,
      caveat: modeledSoil.disclaimer,
    });
  }

  return insights;
}

/**
 * Generates transparent, rule-based crop-specific weather observations using actual live weather data
 * and ICAR/FAO agronomic thresholds for the 10 supported weather crops.
 */
export function generateCropWeatherAdvisory(
  cropId: WeatherCropId,
  current: CurrentWeatherData,
  hourly24h: HourlyWeatherPoint[],
  daily7d: DailyWeatherPoint[],
  modeledSoil: ModeledSoilData
): CropWeatherAdvisory {
  const thresholds = CROP_WEATHER_THRESHOLDS[cropId];
  const temps24h = hourly24h.map((h) => h.temperature_c);
  const maxTemp24h = temps24h.length > 0 ? round1(Math.max(...temps24h)) : current.temperature_c;
  const minTemp24h = temps24h.length > 0 ? round1(Math.min(...temps24h)) : current.temperature_c;
  const rain24hMm = round1(hourly24h.reduce((sum, h) => sum + h.expected_rainfall_mm, 0));
  const rain7dMm = round1(daily7d.reduce((sum, d) => sum + d.rainfall_sum_mm, 0));
  const maxRainProb24h = Math.max(
    0,
    ...hourly24h
      .map((h) => h.rain_probability_percent)
      .filter((v): v is number => typeof v === 'number' && Number.isFinite(v))
  );
  const humidHours = hourly24h.filter(
    (h) =>
      typeof h.relative_humidity_percent === 'number' &&
      h.relative_humidity_percent >= thresholds.fungal_humidity_watch_percent
  ).length;

  const suitabilityObservations: string[] = [];
  const stressIndicators: string[] = [];
  const rainfallConsiderations: string[] = [];
  const irrigationConsiderations: string[] = [];
  const monitoringSuggestions: string[] = [];

  let stressScore = 0;

  // Temperature evaluation against crop thresholds
  if (maxTemp24h >= thresholds.heat_stress_c) {
    stressScore += 2;
    stressIndicators.push(
      `Heat stress threshold reached: 24h peak ${maxTemp24h}°C meets/exceeds ${thresholds.crop_name} heat-watch level (${thresholds.heat_stress_c}°C).`
    );
    suitabilityObservations.push(
      `Afternoon temperatures are warmer than the preferred ${thresholds.optimal_temp_min_c}–${thresholds.optimal_temp_max_c}°C band for ${thresholds.crop_name}.`
    );
  } else if (maxTemp24h > thresholds.optimal_temp_max_c) {
    stressScore += 1;
    stressIndicators.push(
      `Mild warmth above optimum: 24h high (${maxTemp24h}°C) exceeds ideal ${thresholds.optimal_temp_max_c}°C ceiling for ${thresholds.crop_name}.`
    );
    suitabilityObservations.push(
      `Daytime highs are slightly warm for ${thresholds.crop_name}, while overnight lows (${minTemp24h}°C) offer partial recovery.`
    );
  } else if (minTemp24h <= thresholds.cold_stress_c) {
    stressScore += 2;
    stressIndicators.push(
      `Cold stress threshold reached: 24h low ${minTemp24h}°C is at or below ${thresholds.crop_name} cold-watch level (${thresholds.cold_stress_c}°C).`
    );
    suitabilityObservations.push(
      `Nighttime temperatures drop below the preferred ${thresholds.optimal_temp_min_c}–${thresholds.optimal_temp_max_c}°C range for ${thresholds.crop_name}.`
    );
  } else if (minTemp24h < thresholds.optimal_temp_min_c) {
    stressScore += 1;
    suitabilityObservations.push(
      `Overnight low (${minTemp24h}°C) dips slightly below ${thresholds.crop_name} optimal range (${thresholds.optimal_temp_min_c}–${thresholds.optimal_temp_max_c}°C), which may slightly slow growth.`
    );
  } else {
    suitabilityObservations.push(
      `Forecast temperature range (${minTemp24h}°C to ${maxTemp24h}°C) fits well within ${thresholds.crop_name}'s preferred ${thresholds.optimal_temp_min_c}–${thresholds.optimal_temp_max_c}°C window.`
    );
  }

  // Humidity evaluation against crop threshold
  if (current.relative_humidity_percent >= thresholds.fungal_humidity_watch_percent || humidHours >= 6) {
    stressScore += 1;
    stressIndicators.push(
      `Elevated humidity period: ${humidHours} of next 24 hours at or above ${thresholds.fungal_humidity_watch_percent}% RH (current ${current.relative_humidity_percent}%).`
    );
    monitoringSuggestions.push(
      `Scout ${thresholds.crop_name} lower foliage in the morning for early leaf spots, blight lesions, or fungal discoloration (remembering humidity alone does not confirm disease).`
    );
  } else {
    suitabilityObservations.push(
      `Current relative humidity (${current.relative_humidity_percent}%) is below ${thresholds.crop_name}'s elevated foliar-wetness watch level (${thresholds.fungal_humidity_watch_percent}%).`
    );
  }

  // Rainfall evaluation
  if (rain24hMm >= thresholds.heavy_rain_24h_mm) {
    stressScore += thresholds.waterlogging_sensitivity === 'High' ? 2 : 1;
    stressIndicators.push(
      `Heavy rainfall watch: ${rain24hMm} mm forecast over 24h meets/exceeds ${thresholds.heavy_rain_24h_mm} mm drainage watch for ${thresholds.crop_name} (waterlogging sensitivity: ${thresholds.waterlogging_sensitivity}).`
    );
    rainfallConsiderations.push(
      `Ensure furrow and field drainage channels are open for ${thresholds.crop_name}, especially given its ${thresholds.waterlogging_sensitivity.toLowerCase()} sensitivity to waterlogging.`
    );
    irrigationConsiderations.push(
      'Hold scheduled irrigation until the rain event passes and check root-zone drainage afterward.'
    );
  } else if (rain24hMm >= 2 || maxRainProb24h >= 45) {
    rainfallConsiderations.push(
      `Light-to-moderate rain possible (${rain24hMm} mm expected in 24h, peak chance ${maxRainProb24h}%; 7-day outlook ${rain7dMm} mm). Forecasts may shift locally.`
    );
    irrigationConsiderations.push(
      'Verify actual rainfall received in your plot before deciding whether to reduce or delay the next irrigation cycle.'
    );
  } else {
    rainfallConsiderations.push(
      `Minimal rainfall forecast over the next 24 hours (${rain24hMm} mm; 7-day total ${rain7dMm} mm).`
    );
    if (maxTemp24h >= thresholds.optimal_temp_max_c) {
      irrigationConsiderations.push(
        `Maintain timely morning root-zone irrigation for ${thresholds.crop_name} to offset higher daytime evaporation, adjusting for current growth stage.`
      );
    } else {
      irrigationConsiderations.push(
        `Continue standard root-zone irrigation intervals for ${thresholds.crop_name} after checking field soil moisture at root depth.`
      );
    }
  }

  // Crop-specific preventive monitoring additions (accurate agronomy, zero fabricated diagnoses or pesticide dosages)
  const cropSpecificChecks: Record<WeatherCropId, string> = {
    tomato: 'Check lower leaves for early concentric spots or yellowing and ensure staking supports airflow.',
    potato: 'Monitor ridge soil cover over tubers after rain and inspect shaded lower leaves during cool, humid mornings.',
    rice: 'Verify standing water depth in paddies according to growth stage and inspect leaf sheaths during prolonged humid spells.',
    wheat: 'Watch for sudden warm spells during heading/grain filling and avoid excess nitrogen that encourages dense lodging.',
    cotton: 'Inspect squares, bolls, and leaf undersides early in the morning; prevent standing water in black-soil furrows.',
    maize: 'Ensure young maize whorls and root zones drain quickly after heavy showers, as maize is sensitive to waterlogging.',
    chilli: 'Check tender shoot tips for curling or sucking-pest pressure during warm, dry spells and avoid over-wet root collars.',
    groundnut: 'Keep pegging-zone soil friable and well-drained; inspect older leaves for circular spots after rainy humid stretches.',
    soybean: 'Check drainage in low field pockets after heavy rain and scout leaf undersides during warm humid weeks.',
    sugarcane: 'Verify earthing-up and drainage trenches ahead of windy showers to reduce cane lodging risk.',
  };

  monitoringSuggestions.push(cropSpecificChecks[cropId]);

  if (modeledSoil.available && modeledSoil.surface_temperature_0cm_c !== null) {
    monitoringSuggestions.push(
      `Open-Meteo modeled surface soil estimate is ${modeledSoil.surface_temperature_0cm_c}°C (0 cm)${
        modeledSoil.surface_moisture_percent !== null
          ? ` and ${modeledSoil.surface_moisture_percent}% moisture (0–1 cm)`
          : ''
      } — always confirm actual root-zone conditions directly in your field.`
    );
  }

  if (stressIndicators.length === 0) {
    stressIndicators.push(
      `No major heat, cold, or heavy-rain threshold breaches detected for ${thresholds.crop_name} in the next 24 hours.`
    );
  }

  const suitabilityStatus: CropWeatherAdvisory['suitability_status'] =
    stressScore >= 3 ? 'Environmental Stress Alert' : stressScore >= 1 ? 'Watch Conditions' : 'Favourable';

  return {
    crop_id: cropId,
    crop_name: thresholds.crop_name,
    suitability_status: suitabilityStatus,
    thresholds,
    suitability_observations: suitabilityObservations,
    stress_indicators: stressIndicators,
    rainfall_considerations: rainfallConsiderations,
    irrigation_considerations: irrigationConsiderations,
    monitoring_suggestions: monitoringSuggestions,
    scientific_note:
      'Advisory generated via transparent rule-based comparison of live Open-Meteo data against ICAR/FAO general crop climate thresholds. Weather suitability does not diagnose pests or diseases—consult your local KVK or agronomist for field decisions.',
  };
}

export function buildWeatherContextForAssistant(
  weather: LiveWeatherPayload,
  selectedCropId?: WeatherCropId
): WeatherContextForAssistant {
  const temps = weather.hourly_24h.map((h) => h.temperature_c);
  const rainProbs = weather.hourly_24h
    .map((h) => h.rain_probability_percent)
    .filter((v): v is number => typeof v === 'number' && Number.isFinite(v));
  const totalRain24h = round1(weather.hourly_24h.reduce((sum, h) => sum + h.expected_rainfall_mm, 0));
  const hoursAbove80 = weather.hourly_24h.filter(
    (h) => typeof h.relative_humidity_percent === 'number' && h.relative_humidity_percent >= 80
  ).length;

  const locationDisplay = [weather.location.name, weather.location.admin1, weather.location.country]
    .filter(Boolean)
    .join(', ');

  return {
    location_name: locationDisplay || weather.location.name,
    observed_time: weather.current.observed_time,
    timezone: weather.timezone,
    selected_crop_id: selectedCropId,
    selected_crop_name: selectedCropId ? CROP_WEATHER_THRESHOLDS[selectedCropId].crop_name : undefined,
    current: {
      temperature_c: weather.current.temperature_c,
      feels_like_c: weather.current.feels_like_c,
      condition: weather.current.condition_label,
      humidity_percent: weather.current.relative_humidity_percent,
      wind_speed_kmh: weather.current.wind_speed_kmh,
      wind_direction: `${weather.current.wind_direction_cardinal} (${Math.round(weather.current.wind_direction_deg)}°)`,
      rainfall_mm: weather.current.rainfall_mm,
      cloud_cover_percent: weather.current.cloud_cover_percent,
      uv_index: weather.current.uv_index,
      sunrise: weather.current.sunrise,
      sunset: weather.current.sunset,
    },
    next_24h_summary: {
      min_temp_c: temps.length > 0 ? round1(Math.min(...temps)) : weather.current.temperature_c,
      max_temp_c: temps.length > 0 ? round1(Math.max(...temps)) : weather.current.temperature_c,
      max_rain_probability_percent: rainProbs.length > 0 ? Math.max(...rainProbs) : null,
      total_expected_rainfall_mm: totalRain24h,
      hours_above_80_humidity: hoursAbove80,
    },
    daily_7d_summary: weather.daily_7d.map((d) => ({
      date: d.date,
      condition: d.condition_label,
      temp_min_c: d.temp_min_c,
      temp_max_c: d.temp_max_c,
      rain_probability_max_percent: d.rain_probability_max_percent,
      rainfall_sum_mm: d.rainfall_sum_mm,
      wind_speed_max_kmh: d.wind_speed_max_kmh,
    })),
    modeled_soil: weather.modeled_soil.available
      ? {
          surface_temperature_0cm_c: weather.modeled_soil.surface_temperature_0cm_c,
          surface_moisture_percent: weather.modeled_soil.surface_moisture_percent,
        }
      : undefined,
  };
}

export function getLocalizedWeatherCondition(
  localized: { en: string; gu: string; hi: string },
  language: LanguageCode
): string {
  return localized[language] ?? localized.en;
}
