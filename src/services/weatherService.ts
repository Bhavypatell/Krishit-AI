import type {
  GeocodingSearchResult,
  LiveWeatherPayload,
  WeatherCropId,
  WeatherLocation,
} from '../../shared/types.ts';
import { WEATHER_CROP_IDS } from '../../shared/weatherIntelligence.ts';
import { krishitApi } from './api.ts';

const SAVED_LOCATION_KEY = 'krishit_weather_location_v1';
const SAVED_CROP_KEY = 'krishit_weather_crop_v1';
const CLIENT_CACHE_PREFIX = 'krishit_weather_cache_v1_';
export const CLIENT_WEATHER_CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

export const DEFAULT_CLIENT_LOCATION: WeatherLocation = {
  name: 'Anand',
  admin1: 'Gujarat',
  country: 'India',
  latitude: 22.5525,
  longitude: 72.9552,
  timezone: 'Asia/Kolkata',
  source: 'default',
};

interface CachedWeatherRecord {
  expiresAt: number;
  payload: LiveWeatherPayload;
}

const memoryCache = new Map<string, CachedWeatherRecord>();

function getCacheKey(lat: number, lon: number): string {
  return `${lat.toFixed(2)},${lon.toFixed(2)}`;
}

export function getSavedWeatherLocation(): WeatherLocation | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SAVED_LOCATION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<WeatherLocation>;
    if (
      typeof parsed.name === 'string' &&
      typeof parsed.latitude === 'number' &&
      Number.isFinite(parsed.latitude) &&
      typeof parsed.longitude === 'number' &&
      Number.isFinite(parsed.longitude)
    ) {
      return {
        name: parsed.name,
        admin1: typeof parsed.admin1 === 'string' ? parsed.admin1 : undefined,
        country: typeof parsed.country === 'string' ? parsed.country : undefined,
        latitude: parsed.latitude,
        longitude: parsed.longitude,
        timezone: typeof parsed.timezone === 'string' ? parsed.timezone : undefined,
        source:
          parsed.source === 'geolocation' || parsed.source === 'search' || parsed.source === 'default'
            ? parsed.source
            : 'search',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveWeatherLocation(location: WeatherLocation): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SAVED_LOCATION_KEY, JSON.stringify(location));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getSavedWeatherCrop(): WeatherCropId {
  if (typeof window === 'undefined') return 'tomato';
  const saved = window.localStorage.getItem(SAVED_CROP_KEY);
  if (saved && WEATHER_CROP_IDS.includes(saved as WeatherCropId)) {
    return saved as WeatherCropId;
  }
  return 'tomato';
}

export function saveWeatherCrop(cropId: WeatherCropId): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SAVED_CROP_KEY, cropId);
  } catch {
    // Ignore storage errors
  }
}

function readCachedForecast(lat: number, lon: number): LiveWeatherPayload | null {
  const key = getCacheKey(lat, lon);
  const now = Date.now();

  const mem = memoryCache.get(key);
  if (mem && mem.expiresAt > now) {
    return { ...mem.payload, cache_hit: true };
  }

  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(`${CLIENT_CACHE_PREFIX}${key}`);
      if (raw) {
        const parsed = JSON.parse(raw) as CachedWeatherRecord;
        if (parsed && parsed.expiresAt > now && parsed.payload?.current && parsed.payload?.daily_7d) {
          memoryCache.set(key, parsed);
          return { ...parsed.payload, cache_hit: true };
        }
      }
    } catch {
      // Corrupted cache entry ignored
    }
  }
  return null;
}

function writeCachedForecast(lat: number, lon: number, payload: LiveWeatherPayload): void {
  const key = getCacheKey(lat, lon);
  const record: CachedWeatherRecord = {
    expiresAt: Date.now() + CLIENT_WEATHER_CACHE_TTL_MS,
    payload,
  };
  memoryCache.set(key, record);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(`${CLIENT_CACHE_PREFIX}${key}`, JSON.stringify(record));
    } catch {
      // Ignore storage quota errors
    }
  }
}

export type GeolocationDetectionResult =
  | { status: 'granted'; location: WeatherLocation }
  | { status: 'denied'; message: string }
  | { status: 'unavailable'; message: string }
  | { status: 'timeout'; message: string };

/**
 * Requests browser geolocation permission and reverse geocodes coordinates to city/region.
 * Never assumes permission is granted; returns explicit status so UI can show city search fallback.
 */
export async function detectBrowserLocation(): Promise<GeolocationDetectionResult> {
  if (typeof window === 'undefined' || !('geolocation' in navigator)) {
    return {
      status: 'unavailable',
      message: 'Browser geolocation is not supported on this device. Please search for your city manually.',
    };
  }

  return new Promise<GeolocationDetectionResult>((resolve) => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = Math.round(position.coords.latitude * 10000) / 10000;
        const lon = Math.round(position.coords.longitude * 10000) / 10000;
        try {
          const res = await krishitApi.reverseGeocodeLocation(lat, lon);
          resolve({
            status: 'granted',
            location: {
              ...res.location,
              latitude: lat,
              longitude: lon,
              source: 'geolocation',
            },
          });
        } catch {
          resolve({
            status: 'granted',
            location: {
              name: `Detected Location (${lat.toFixed(2)}°, ${lon.toFixed(2)}°)`,
              latitude: lat,
              longitude: lon,
              source: 'geolocation',
            },
          });
        }
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          resolve({
            status: 'denied',
            message:
              'Location permission was denied. Search for your city or village below to load live Open-Meteo weather.',
          });
        } else if (error.code === error.TIMEOUT) {
          resolve({
            status: 'timeout',
            message:
              'Location detection timed out. Please search for your city manually or try again.',
          });
        } else {
          resolve({
            status: 'unavailable',
            message:
              'Current device location is unavailable. Please search for your city below.',
          });
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 9000,
        maximumAge: 10 * 60 * 1000,
      }
    );
  });
}

export const weatherService = {
  getSavedLocation: getSavedWeatherLocation,
  saveLocation: saveWeatherLocation,
  getDefaultLocation: () => DEFAULT_CLIENT_LOCATION,
  getSavedCrop: getSavedWeatherCrop,
  saveCrop: saveWeatherCrop,

  async getForecast(
    location: WeatherLocation,
    options?: { forceRefresh?: boolean }
  ): Promise<LiveWeatherPayload> {
    if (!options?.forceRefresh) {
      const cached = readCachedForecast(location.latitude, location.longitude);
      if (cached) {
        return {
          ...cached,
          location: {
            ...cached.location,
            name: location.name || cached.location.name,
            admin1: location.admin1 ?? cached.location.admin1,
            country: location.country ?? cached.location.country,
            source: location.source,
          },
        };
      }
    }

    const fresh = await krishitApi.getLiveWeather({
      latitude: location.latitude,
      longitude: location.longitude,
      name: location.name,
      admin1: location.admin1,
      country: location.country,
      source: location.source,
      refresh: Boolean(options?.forceRefresh),
    });

    writeCachedForecast(location.latitude, location.longitude, fresh);
    return fresh;
  },

  async searchCities(query: string): Promise<GeocodingSearchResult[]> {
    const trimmed = query.trim();
    if (trimmed.length < 2) return [];
    const data = await krishitApi.searchWeatherLocations(trimmed);
    return data.results;
  },

  detectBrowserLocation,
};

export function formatLocationLabel(location: WeatherLocation): string {
  return [location.name, location.admin1, location.country].filter(Boolean).join(', ');
}
