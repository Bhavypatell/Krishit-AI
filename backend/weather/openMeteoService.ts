import type {
  CurrentWeatherData,
  DailyWeatherPoint,
  GeocodingSearchResult,
  HourlyWeatherPoint,
  LiveWeatherPayload,
  ModeledSoilData,
  WeatherLocation,
} from '../../shared/types.ts';
import {
  decodeWmoWeatherCode,
  generateAgriculturalInsights,
  validateOpenMeteoForecastResponse,
  windDegreesToCardinal,
  type RawOpenMeteoForecast,
} from '../../shared/weatherIntelligence.ts';

const OPEN_METEO_FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const OPEN_METEO_GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const REVERSE_GEOCODE_URL = 'https://nominatim.openstreetmap.org/reverse';

export const WEATHER_CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const REQUEST_TIMEOUT_MS = 12_000;

export const DEFAULT_WEATHER_LOCATION: WeatherLocation = {
  name: 'Anand',
  admin1: 'Gujarat',
  country: 'India',
  latitude: 22.5525,
  longitude: 72.9552,
  timezone: 'Asia/Kolkata',
  source: 'default',
};

export const OPEN_METEO_CURRENT_VARS = [
  'temperature_2m',
  'apparent_temperature',
  'relative_humidity_2m',
  'precipitation',
  'rain',
  'weather_code',
  'cloud_cover',
  'wind_speed_10m',
  'wind_direction_10m',
  'is_day',
];

export const OPEN_METEO_HOURLY_VARS = [
  'temperature_2m',
  'relative_humidity_2m',
  'precipitation_probability',
  'precipitation',
  'rain',
  'weather_code',
  'wind_speed_10m',
  'uv_index',
  'soil_temperature_0cm',
  'soil_moisture_0_to_1cm',
];

export const OPEN_METEO_DAILY_VARS = [
  'weather_code',
  'temperature_2m_max',
  'temperature_2m_min',
  'sunrise',
  'sunset',
  'uv_index_max',
  'precipitation_sum',
  'precipitation_probability_max',
  'wind_speed_10m_max',
];

export class WeatherServiceError extends Error {
  status: number;
  code: string;

  constructor(message: string, status: number, code: string) {
    super(message);
    this.name = 'WeatherServiceError';
    this.status = status;
    this.code = code;
  }
}

interface CacheEntry<T> {
  expiresAt: number;
  value: T;
}

const forecastCache = new Map<string, CacheEntry<LiveWeatherPayload>>();
const geocodingCache = new Map<string, CacheEntry<GeocodingSearchResult[]>>();
const reverseCache = new Map<string, CacheEntry<WeatherLocation>>();

export function clearWeatherCaches(): void {
  forecastCache.clear();
  geocodingCache.clear();
  reverseCache.clear();
}

export function validateCoordinates(
  lat: number,
  lon: number
): { valid: true; latitude: number; longitude: number } | { valid: false; message: string } {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    return { valid: false, message: 'Latitude and longitude must be valid numbers.' };
  }
  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
    return {
      valid: false,
      message: 'Coordinates out of range. Latitude must be between -90 and 90, longitude between -180 and 180.',
    };
  }
  return { valid: true, latitude: lat, longitude: lon };
}

async function fetchJsonWithTimeout(url: string, fetchImpl: typeof fetch = fetch): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetchImpl(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'User-Agent': 'KrishitAI-Weather/1.0',
      },
      signal: controller.signal,
    });
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    throw new WeatherServiceError(
      isAbort
        ? 'The weather service timed out. Please check your connection and try again.'
        : 'Unable to reach the live Open-Meteo weather service. Check network connectivity and click Retry.',
      503,
      'WEATHER_NETWORK_ERROR'
    );
  } finally {
    clearTimeout(timer);
  }
}

function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

function safeNumber(val: number | null | undefined, fallback = 0): number {
  return typeof val === 'number' && Number.isFinite(val) ? val : fallback;
}

function safeNullableNumber(val: number | null | undefined): number | null {
  return typeof val === 'number' && Number.isFinite(val) ? val : null;
}

/**
 * Transforms a validated raw Open-Meteo response into a structured Krishit AI LiveWeatherPayload,
 * accurately aligning the 24-hour forecast slice and current UV/soil variables to current.time.
 */
export function transformOpenMeteoForecast(
  raw: RawOpenMeteoForecast,
  location: WeatherLocation,
  cacheHit = false
): LiveWeatherPayload {
  const c = raw.current!;
  const h = raw.hourly!;
  const d = raw.daily!;

  const currentTimeStr = c.time!;
  const currentHourPrefix = currentTimeStr.slice(0, 13); // e.g. "2026-04-12T14"
  const hourlyTimes = h.time!;

  let currentHourIdx = hourlyTimes.findIndex((t) => t.startsWith(currentHourPrefix));
  if (currentHourIdx === -1) {
    currentHourIdx = hourlyTimes.findIndex((t) => t >= currentTimeStr);
  }
  if (currentHourIdx === -1) {
    currentHourIdx = 0;
  }

  const isDay = c.is_day !== 0;
  const currentCode = safeNumber(c.weather_code, 0);
  const currentWmo = decodeWmoWeatherCode(currentCode, isDay);
  const windDeg = safeNumber(c.wind_direction_10m, 0);

  const currentUvRaw = safeNullableNumber(h.uv_index?.[currentHourIdx]);
  const todayUvMax = safeNullableNumber(d.uv_index_max?.[0]);

  const current: CurrentWeatherData = {
    observed_time: currentTimeStr,
    temperature_c: round1(safeNumber(c.temperature_2m)),
    feels_like_c: round1(safeNumber(c.apparent_temperature)),
    relative_humidity_percent: Math.round(safeNumber(c.relative_humidity_2m)),
    wind_speed_kmh: round1(safeNumber(c.wind_speed_10m)),
    wind_direction_deg: Math.round(windDeg),
    wind_direction_cardinal: windDegreesToCardinal(windDeg),
    rainfall_mm: round1(safeNumber(c.rain, safeNumber(c.precipitation, 0))),
    precipitation_mm: round1(safeNumber(c.precipitation, 0)),
    cloud_cover_percent: Math.round(safeNumber(c.cloud_cover, 0)),
    weather_code: currentCode,
    condition_label: currentWmo.label,
    condition_localized: currentWmo.localized,
    icon: currentWmo.icon,
    is_day: isDay,
    sunrise: typeof d.sunrise?.[0] === 'string' ? d.sunrise[0] : null,
    sunset: typeof d.sunset?.[0] === 'string' ? d.sunset[0] : null,
    uv_index: currentUvRaw !== null ? round1(currentUvRaw) : null,
    uv_index_max_today: todayUvMax !== null ? round1(todayUvMax) : null,
  };

  // Build next 24 hours starting at current local hour
  const hourly24h: HourlyWeatherPoint[] = [];
  const endIdx = Math.min(currentHourIdx + 24, hourlyTimes.length);
  for (let i = currentHourIdx; i < endIdx; i++) {
    const timeStr = hourlyTimes[i];
    const hourNum = Number.parseInt(timeStr.slice(11, 13), 10);
    const pointIsDay = Number.isFinite(hourNum) ? hourNum >= 6 && hourNum < 19 : true;
    const code = safeNumber(h.weather_code?.[i], 0);
    const wmo = decodeWmoWeatherCode(code, pointIsDay);
    const rainAmt = safeNumber(h.rain?.[i], safeNumber(h.precipitation?.[i], 0));
    const humidityVal = safeNullableNumber(h.relative_humidity_2m?.[i]);
    const rainProbVal = safeNullableNumber(h.precipitation_probability?.[i]);
    const windVal = safeNullableNumber(h.wind_speed_10m?.[i]);
    const uvVal = safeNullableNumber(h.uv_index?.[i]);

    hourly24h.push({
      time: timeStr,
      temperature_c: round1(safeNumber(h.temperature_2m?.[i])),
      relative_humidity_percent: humidityVal !== null ? Math.round(humidityVal) : null,
      rain_probability_percent: rainProbVal !== null ? Math.round(rainProbVal) : null,
      expected_rainfall_mm: round1(rainAmt),
      wind_speed_kmh: windVal !== null ? round1(windVal) : null,
      uv_index: uvVal !== null ? round1(uvVal) : null,
      weather_code: code,
      condition_label: wmo.label,
      icon: wmo.icon,
      is_day: pointIsDay,
    });
  }

  // Build 7-day forecast
  const dailyTimes = d.time!;
  const daily7d: DailyWeatherPoint[] = [];
  const daysCount = Math.min(7, dailyTimes.length);
  for (let i = 0; i < daysCount; i++) {
    const code = safeNumber(d.weather_code?.[i], 0);
    const wmo = decodeWmoWeatherCode(code, true);
    const rainProb = safeNullableNumber(d.precipitation_probability_max?.[i]);
    const uvMax = safeNullableNumber(d.uv_index_max?.[i]);

    daily7d.push({
      date: dailyTimes[i],
      weather_code: code,
      condition_label: wmo.label,
      condition_localized: wmo.localized,
      icon: wmo.icon,
      temp_min_c: round1(safeNumber(d.temperature_2m_min?.[i])),
      temp_max_c: round1(safeNumber(d.temperature_2m_max?.[i])),
      rain_probability_max_percent: rainProb !== null ? Math.round(rainProb) : null,
      rainfall_sum_mm: round1(safeNumber(d.precipitation_sum?.[i], 0)),
      wind_speed_max_kmh: round1(safeNumber(d.wind_speed_10m_max?.[i], 0)),
      uv_index_max: uvMax !== null ? round1(uvMax) : null,
      sunrise: typeof d.sunrise?.[i] === 'string' ? d.sunrise[i] : null,
      sunset: typeof d.sunset?.[i] === 'string' ? d.sunset[i] : null,
    });
  }

  // Extract Open-Meteo modeled soil variables (0 cm temperature & 0-1 cm moisture)
  const soilTempRaw = safeNullableNumber(h.soil_temperature_0cm?.[currentHourIdx]);
  const soilMoistureRaw = safeNullableNumber(h.soil_moisture_0_to_1cm?.[currentHourIdx]);
  const modeledSoil: ModeledSoilData = {
    available: soilTempRaw !== null || soilMoistureRaw !== null,
    surface_temperature_0cm_c: soilTempRaw !== null ? round1(soilTempRaw) : null,
    surface_moisture_0_to_1cm_m3m3:
      soilMoistureRaw !== null ? Math.round(soilMoistureRaw * 1000) / 1000 : null,
    surface_moisture_percent: soilMoistureRaw !== null ? round1(soilMoistureRaw * 100) : null,
    estimate_time: hourlyTimes[currentHourIdx] ?? currentTimeStr,
    source_label: 'Open-Meteo Land-Surface Model Estimate',
    disclaimer:
      'Modeled soil estimate from Open-Meteo numerical weather models (0–1 cm surface layer), NOT a direct field sensor reading. Actual root-zone moisture depends on local irrigation, soil type, and crop cover.',
  };

  const agriculturalInsights = generateAgriculturalInsights(
    current,
    hourly24h,
    daily7d,
    modeledSoil
  );

  return {
    location: {
      ...location,
      timezone: raw.timezone || location.timezone || 'auto',
    },
    current,
    hourly_24h: hourly24h,
    daily_7d: daily7d,
    modeled_soil: modeledSoil,
    agricultural_insights: agriculturalInsights,
    timezone: raw.timezone || 'UTC',
    timezone_abbreviation: raw.timezone_abbreviation || '',
    fetched_at: new Date().toISOString(),
    data_source: 'Open-Meteo',
    cache_hit: cacheHit,
    api_variables_used: {
      current: [...OPEN_METEO_CURRENT_VARS],
      hourly: [...OPEN_METEO_HOURLY_VARS],
      daily: [...OPEN_METEO_DAILY_VARS],
    },
  };
}

export async function fetchLiveWeatherForecast(
  params: {
    latitude: number;
    longitude: number;
    name?: string;
    admin1?: string;
    country?: string;
    source?: WeatherLocation['source'];
    bypassCache?: boolean;
  },
  fetchImpl: typeof fetch = fetch
): Promise<LiveWeatherPayload> {
  const coordCheck = validateCoordinates(params.latitude, params.longitude);
  if (!coordCheck.valid) {
    throw new WeatherServiceError(coordCheck.message, 400, 'WEATHER_INVALID_LOCATION');
  }

  const lat = Math.round(coordCheck.latitude * 10000) / 10000;
  const lon = Math.round(coordCheck.longitude * 10000) / 10000;
  const cacheKey = `${lat.toFixed(2)},${lon.toFixed(2)}`;

  const resolvedLocation: WeatherLocation = {
    name: params.name?.trim() || `Location (${lat.toFixed(2)}, ${lon.toFixed(2)})`,
    admin1: params.admin1?.trim() || undefined,
    country: params.country?.trim() || undefined,
    latitude: lat,
    longitude: lon,
    source: params.source ?? 'search',
  };

  if (!params.bypassCache) {
    const cached = forecastCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return {
        ...cached.value,
        location: {
          ...cached.value.location,
          name: params.name?.trim() ? resolvedLocation.name : cached.value.location.name,
          admin1: params.admin1?.trim() ? resolvedLocation.admin1 : cached.value.location.admin1,
          country: params.country?.trim() ? resolvedLocation.country : cached.value.location.country,
          source: params.source ?? cached.value.location.source,
        },
        cache_hit: true,
      };
    }
  }

  const query = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: OPEN_METEO_CURRENT_VARS.join(','),
    hourly: OPEN_METEO_HOURLY_VARS.join(','),
    daily: OPEN_METEO_DAILY_VARS.join(','),
    timezone: 'auto',
    forecast_days: '7',
    temperature_unit: 'celsius',
    wind_speed_unit: 'kmh',
    precipitation_unit: 'mm',
  });

  const response = await fetchJsonWithTimeout(`${OPEN_METEO_FORECAST_URL}?${query.toString()}`, fetchImpl);

  if (response.status === 429) {
    throw new WeatherServiceError(
      'Open-Meteo weather rate limit reached. Please wait a minute and click Retry.',
      429,
      'WEATHER_RATE_LIMIT'
    );
  }
  if (response.status === 400) {
    throw new WeatherServiceError(
      'The requested coordinates were rejected by Open-Meteo. Please select another city or retry location detection.',
      400,
      'WEATHER_INVALID_LOCATION'
    );
  }
  if (!response.ok) {
    throw new WeatherServiceError(
      `Open-Meteo weather service is temporarily unavailable (HTTP ${response.status}). Please retry shortly.`,
      503,
      'WEATHER_API_UNAVAILABLE'
    );
  }

  let rawJson: unknown;
  try {
    rawJson = await response.json();
  } catch {
    throw new WeatherServiceError(
      'Open-Meteo returned malformed JSON data. Please retry.',
      502,
      'WEATHER_EMPTY_RESPONSE'
    );
  }

  const validated = validateOpenMeteoForecastResponse(rawJson);
  if (!validated.valid) {
    throw new WeatherServiceError(validated.message, 502, validated.code);
  }

  const payload = transformOpenMeteoForecast(validated.data, resolvedLocation, false);
  forecastCache.set(cacheKey, {
    expiresAt: Date.now() + WEATHER_CACHE_TTL_MS,
    value: payload,
  });
  return payload;
}

export async function searchWeatherLocations(
  queryText: string,
  fetchImpl: typeof fetch = fetch
): Promise<GeocodingSearchResult[]> {
  const cleaned = queryText.trim();
  if (cleaned.length < 2) {
    return [];
  }

  const cacheKey = cleaned.toLowerCase();
  const cached = geocodingCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value;
  }

  const qs = new URLSearchParams({
    name: cleaned,
    count: '8',
    language: 'en',
    format: 'json',
  });

  const response = await fetchJsonWithTimeout(`${OPEN_METEO_GEOCODING_URL}?${qs.toString()}`, fetchImpl);

  if (response.status === 429) {
    throw new WeatherServiceError(
      'Location search rate limit reached. Please wait briefly and try again.',
      429,
      'WEATHER_RATE_LIMIT'
    );
  }
  if (!response.ok) {
    throw new WeatherServiceError(
      `Open-Meteo geocoding service unavailable (HTTP ${response.status}). Please try again.`,
      503,
      'WEATHER_API_UNAVAILABLE'
    );
  }

  let rawJson: { results?: Array<Record<string, unknown>> };
  try {
    rawJson = (await response.json()) as { results?: Array<Record<string, unknown>> };
  } catch {
    throw new WeatherServiceError(
      'Unable to parse city search results from Open-Meteo.',
      502,
      'WEATHER_EMPTY_RESPONSE'
    );
  }

  const results: GeocodingSearchResult[] = Array.isArray(rawJson?.results)
    ? rawJson.results
        .filter(
          (item) =>
            typeof item?.name === 'string' &&
            typeof item?.latitude === 'number' &&
            typeof item?.longitude === 'number'
        )
        .map((item, idx) => ({
          id: typeof item.id === 'number' ? item.id : idx + 1,
          name: String(item.name),
          admin1: typeof item.admin1 === 'string' ? item.admin1 : undefined,
          country: typeof item.country === 'string' ? item.country : undefined,
          country_code: typeof item.country_code === 'string' ? item.country_code : undefined,
          latitude: Number(item.latitude),
          longitude: Number(item.longitude),
          timezone: typeof item.timezone === 'string' ? item.timezone : undefined,
          population: typeof item.population === 'number' ? item.population : undefined,
        }))
    : [];

  geocodingCache.set(cacheKey, {
    expiresAt: Date.now() + WEATHER_CACHE_TTL_MS,
    value: results,
  });
  return results;
}

export async function reverseGeocodeLocation(
  latitude: number,
  longitude: number,
  fetchImpl: typeof fetch = fetch
): Promise<WeatherLocation> {
  const coordCheck = validateCoordinates(latitude, longitude);
  if (!coordCheck.valid) {
    throw new WeatherServiceError(coordCheck.message, 400, 'WEATHER_INVALID_LOCATION');
  }

  const lat = Math.round(coordCheck.latitude * 10000) / 10000;
  const lon = Math.round(coordCheck.longitude * 10000) / 10000;
  const cacheKey = `${lat.toFixed(2)},${lon.toFixed(2)}`;
  const cached = reverseCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value;
  }

  const fallback: WeatherLocation = {
    name: `Detected Location (${lat.toFixed(2)}°, ${lon.toFixed(2)}°)`,
    latitude: lat,
    longitude: lon,
    source: 'geolocation',
  };

  try {
    const qs = new URLSearchParams({
      format: 'jsonv2',
      lat: String(lat),
      lon: String(lon),
      'accept-language': 'en',
    });
    const response = await fetchJsonWithTimeout(`${REVERSE_GEOCODE_URL}?${qs.toString()}`, fetchImpl);
    if (!response.ok) {
      return fallback;
    }
    const data = (await response.json()) as {
      address?: {
        city?: string;
        town?: string;
        village?: string;
        municipality?: string;
        county?: string;
        state_district?: string;
        state?: string;
        country?: string;
      };
    };

    const addr = data.address ?? {};
    const cityName = (
      addr.city ||
      addr.town ||
      addr.village ||
      addr.municipality ||
      addr.state_district ||
      addr.county ||
      ''
    ).trim();
    const region = (addr.state || '').trim() || undefined;
    const country = (addr.country || '').trim() || undefined;

    if (!cityName) {
      return fallback;
    }

    const resolved: WeatherLocation = {
      name: cityName,
      admin1: region && region !== cityName ? region : undefined,
      country,
      latitude: lat,
      longitude: lon,
      source: 'geolocation',
    };
    reverseCache.set(cacheKey, {
      expiresAt: Date.now() + WEATHER_CACHE_TTL_MS,
      value: resolved,
    });
    return resolved;
  } catch {
    return fallback;
  }
}
