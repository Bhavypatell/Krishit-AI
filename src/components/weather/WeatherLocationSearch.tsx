import { useEffect, useRef, useState } from 'react';
import { Loader2, LocateFixed, MapPin, RefreshCw, Search, X } from 'lucide-react';
import type { GeocodingSearchResult, WeatherLocation } from '../../../shared/types.ts';
import type { TranslationDictionary } from '../../translations/index.ts';
import { formatLocationLabel, weatherService } from '../../services/weatherService.ts';

interface WeatherLocationSearchProps {
  currentLocation: WeatherLocation;
  onSelectLocation: (location: WeatherLocation) => void;
  onDetectLocation: () => void;
  onRefresh: () => void;
  detectingLocation: boolean;
  refreshing: boolean;
  locationNotice: string | null;
  lastUpdatedLabel: string | null;
  t: TranslationDictionary;
}

export function WeatherLocationSearch({
  currentLocation,
  onSelectLocation,
  onDetectLocation,
  onRefresh,
  detectingLocation,
  refreshing,
  locationNotice,
  lastUpdatedLabel,
  t,
}: WeatherLocationSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingSearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setSearchError(null);
      setSearching(false);
      return;
    }

    let cancelled = false;
    setSearching(true);
    setSearchError(null);

    const timer = window.setTimeout(async () => {
      try {
        const matches = await weatherService.searchCities(trimmed);
        if (!cancelled) {
          setResults(matches);
          setDropdownOpen(true);
        }
      } catch (err) {
        if (!cancelled) {
          setResults([]);
          setSearchError(
            err instanceof Error ? err.message : 'Unable to search cities right now.'
          );
          setDropdownOpen(true);
        }
      } finally {
        if (!cancelled) {
          setSearching(false);
        }
      }
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query]);

  const handleChooseCity = (item: GeocodingSearchResult) => {
    onSelectLocation({
      name: item.name,
      admin1: item.admin1,
      country: item.country,
      latitude: item.latitude,
      longitude: item.longitude,
      timezone: item.timezone,
      source: 'search',
    });
    setQuery('');
    setResults([]);
    setDropdownOpen(false);
    setSearchError(null);
  };

  return (
    <section
      aria-label="Weather location controls"
      className="p-4 sm:p-5 rounded-lg border border-[#E2DCD0] dark:border-[#24322B] bg-[#FFFFFF] dark:bg-[#141E19] space-y-3"
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-3">
        {/* City Search Input */}
        <div ref={containerRef} className="relative flex-1 min-w-0">
          <Search
            className="w-4 h-4 text-[#6B7870] dark:text-[#8E9E94] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value.trim().length >= 2) {
                setDropdownOpen(true);
              }
            }}
            onFocus={() => {
              if (query.trim().length >= 2) setDropdownOpen(true);
            }}
            placeholder={t.weather.searchPlaceholder}
            aria-label={t.weather.searchPlaceholder}
            data-testid="weather-city-search-input"
            className="w-full pl-9 pr-9 py-2.5 text-sm rounded-md border border-[#DCD5C8] dark:border-[#283830] bg-[#FAF8F4] dark:bg-[#0E1512] text-[#18221D] dark:text-[#EEF2EF] placeholder:text-[#76847C] focus:outline-none focus:border-[#1B4332] dark:focus:border-[#74C69D]"
          />
          {searching ? (
            <Loader2
              className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D] animate-spin absolute right-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
          ) : (
            query.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setResults([]);
                  setDropdownOpen(false);
                }}
                aria-label="Clear city search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B7870] hover:text-[#18221D] dark:hover:text-[#EEF2EF] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )
          )}

          {dropdownOpen && query.trim().length >= 2 && (
            <div
              role="listbox"
              aria-label="City search results"
              className="absolute left-0 right-0 mt-1.5 z-30 rounded-md border border-[#DCD5C8] dark:border-[#283830] bg-[#FFFFFF] dark:bg-[#141E19] shadow-lg max-h-64 overflow-y-auto"
            >
              {searchError ? (
                <p className="px-3.5 py-3 text-xs text-[#9A4216] dark:text-[#E5A383]">{searchError}</p>
              ) : results.length === 0 && !searching ? (
                <p className="px-3.5 py-3 text-xs text-[#647169] dark:text-[#96A69C]">
                  {t.weather.searchNoResults}
                </p>
              ) : (
                <ul className="divide-y divide-[#ECE7DC] dark:divide-[#223029]">
                  {results.map((item) => (
                    <li key={`${item.id}-${item.latitude}-${item.longitude}`}>
                      <button
                        type="button"
                        onClick={() => handleChooseCity(item)}
                        data-testid={`weather-city-option-${item.name.toLowerCase()}`}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-[#F4F0E8] dark:hover:bg-[#1B2A23] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#14281E] dark:text-[#F3F7F4] truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#647169] dark:text-[#96A69C] truncate">
                            {[item.admin1, item.country].filter(Boolean).join(', ')}
                          </p>
                        </div>
                        <span className="text-[11px] font-mono-tabular text-[#6B7870] dark:text-[#8E9E94] shrink-0">
                          {item.latitude.toFixed(2)}°, {item.longitude.toFixed(2)}°
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Geolocation & Refresh Actions */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onDetectLocation}
            disabled={detectingLocation}
            data-testid="weather-detect-location-btn"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md border border-[#D4CCB9] dark:border-[#2D3E35] bg-[#FAF8F4] dark:bg-[#101915] hover:bg-[#F1ECE1] dark:hover:bg-[#1C2A24] text-xs font-medium text-[#1D2D25] dark:text-[#DFEAE3] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
          >
            {detectingLocation ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <LocateFixed className="w-3.5 h-3.5 text-[#1B4332] dark:text-[#74C69D]" aria-hidden="true" />
            )}
            <span>{detectingLocation ? t.weather.detectingLocation : t.weather.detectLocation}</span>
          </button>

          <button
            type="button"
            onClick={onRefresh}
            disabled={refreshing}
            data-testid="weather-refresh-btn"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md bg-[#1B4332] hover:bg-[#143326] dark:bg-[#2D6A4F] dark:hover:bg-[#388060] text-xs font-medium text-[#FAF8F4] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>{refreshing ? t.weather.refreshing : t.weather.refreshButton}</span>
          </button>
        </div>
      </div>

      {/* Active Location Metadata Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#ECE7DC] dark:border-[#223029] text-xs text-[#5E6B63] dark:text-[#96A69C]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
          <MapPin className="w-3.5 h-3.5 text-[#1B4332] dark:text-[#74C69D] shrink-0" aria-hidden="true" />
          <span className="font-medium text-[#18221D] dark:text-[#EEF2EF] truncate">
            {formatLocationLabel(currentLocation)}
          </span>
          <span className="font-mono-tabular text-[11px] text-[#6B7870] dark:text-[#8E9E94]">
            ({currentLocation.latitude.toFixed(2)}°N, {currentLocation.longitude.toFixed(2)}°E)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
          {lastUpdatedLabel && (
            <span className="font-mono-tabular">
              {t.weather.lastUpdated}: {lastUpdatedLabel}
            </span>
          )}
          <span className="text-[#2D6A4F] dark:text-[#74C69D] font-medium">
            {t.weather.dataSourceLabel}
          </span>
        </div>
      </div>

      {/* Geolocation Permission Denied / Status Notice */}
      {locationNotice && (
        <p
          role="status"
          className="text-xs px-3 py-2 rounded-md border border-[#E5D7B8] dark:border-[#493D26] bg-[#FAF4E8] dark:bg-[#211C13] text-[#6E4D14] dark:text-[#E2B25E]"
        >
          {locationNotice}
        </p>
      )}
    </section>
  );
}
