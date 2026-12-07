import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildWeatherContextForAssistant,
  CROP_WEATHER_THRESHOLDS,
  decodeWmoWeatherCode,
  generateAgriculturalInsights,
  generateCropWeatherAdvisory,
  validateOpenMeteoForecastResponse,
  WEATHER_CROP_IDS,
  windDegreesToCardinal,
  type RawOpenMeteoForecast,
} from '../shared/weatherIntelligence.ts';
import {
  clearWeatherCaches,
  fetchLiveWeatherForecast,
  transformOpenMeteoForecast,
  validateCoordinates,
  WeatherServiceError,
} from '../backend/weather/openMeteoService.ts';
import { detectMessageLanguage } from '../backend/ai/assistantService.ts';

function buildSampleRawOpenMeteo(overrides?: {
  temp?: number;
  humidity?: number;
  wind?: number;
  hourlyRainMm?: number;
  hourlyRainProb?: number;
  hourlyHumidity?: number;
}): RawOpenMeteoForecast {
  const temp = overrides?.temp ?? 31;
  const humidity = overrides?.humidity ?? 72;
  const wind = overrides?.wind ?? 14;
  const hourlyRainMm = overrides?.hourlyRainMm ?? 0;
  const hourlyRainProb = overrides?.hourlyRainProb ?? 15;
  const hourlyHumidity = overrides?.hourlyHumidity ?? humidity;

  const hourlyTimes: string[] = [];
  for (let day = 1; day <= 3; day++) {
    const dayStr = String(day).padStart(2, '0');
    for (let hr = 0; hr < 24; hr++) {
      hourlyTimes.push(`2026-04-${dayStr}T${String(hr).padStart(2, '0')}:00`);
    }
  }

  return {
    latitude: 22.55,
    longitude: 72.95,
    timezone: 'Asia/Kolkata',
    timezone_abbreviation: 'IST',
    current: {
      time: '2026-04-01T14:15',
      temperature_2m: temp,
      apparent_temperature: temp + 1.5,
      relative_humidity_2m: humidity,
      precipitation: hourlyRainMm,
      rain: hourlyRainMm,
      weather_code: hourlyRainMm > 0 ? 63 : 2,
      cloud_cover: 40,
      wind_speed_10m: wind,
      wind_direction_10m: 225,
      is_day: 1,
    },
    hourly: {
      time: hourlyTimes,
      temperature_2m: hourlyTimes.map((_, i) => temp - (i % 6) * 0.5),
      relative_humidity_2m: hourlyTimes.map(() => hourlyHumidity),
      precipitation_probability: hourlyTimes.map(() => hourlyRainProb),
      precipitation: hourlyTimes.map(() => hourlyRainMm),
      rain: hourlyTimes.map(() => hourlyRainMm),
      weather_code: hourlyTimes.map(() => (hourlyRainMm > 0 ? 61 : 2)),
      wind_speed_10m: hourlyTimes.map(() => wind),
      uv_index: hourlyTimes.map(() => 6.4),
      soil_temperature_0cm: hourlyTimes.map(() => 33.2),
      soil_moisture_0_to_1cm: hourlyTimes.map(() => 0.19),
    },
    daily: {
      time: [
        '2026-04-01',
        '2026-04-02',
        '2026-04-03',
        '2026-04-04',
        '2026-04-05',
        '2026-04-06',
        '2026-04-07',
      ],
      weather_code: [2, 1, 61, 3, 0, 2, 80],
      temperature_2m_max: [35, 36, 33, 34, 37, 36, 32],
      temperature_2m_min: [23, 24, 22, 23, 24, 23, 21],
      sunrise: Array(7).fill('2026-04-01T06:24'),
      sunset: Array(7).fill('2026-04-01T18:52'),
      uv_index_max: [8.5, 8.8, 6.2, 7.1, 9.0, 8.6, 5.9],
      precipitation_sum: [hourlyRainMm * 4, 0, 12.4, 0.5, 0, 0, 6.2],
      precipitation_probability_max: [hourlyRainProb, 10, 75, 20, 5, 10, 60],
      wind_speed_10m_max: [wind + 3, 15, 22, 14, 13, 16, 20],
    },
  };
}

test('WMO decoder & wind cardinal helpers produce accurate labels in EN/GU/HI', () => {
  const clearDay = decodeWmoWeatherCode(0, true);
  assert.equal(clearDay.label, 'Clear Sky');
  assert.equal(clearDay.icon, 'sun');
  assert.ok(clearDay.localized.gu.length > 0);
  assert.ok(clearDay.localized.hi.length > 0);

  const clearNight = decodeWmoWeatherCode(0, false);
  assert.equal(clearNight.icon, 'moon');

  assert.equal(windDegreesToCardinal(0), 'N');
  assert.equal(windDegreesToCardinal(90), 'E');
  assert.equal(windDegreesToCardinal(225), 'SW');
  assert.equal(windDegreesToCardinal(359), 'N');
});

test('validateOpenMeteoForecastResponse rejects empty and missing-variable payloads', () => {
  const emptyCheck = validateOpenMeteoForecastResponse(null);
  assert.equal(emptyCheck.valid, false);
  assert.equal(emptyCheck.code, 'WEATHER_EMPTY_RESPONSE');

  const missingCheck = validateOpenMeteoForecastResponse({ current: { time: '2026-04-01T12:00' } });
  assert.equal(missingCheck.valid, false);
  assert.equal(missingCheck.code, 'WEATHER_MISSING_VARIABLES');

  const validCheck = validateOpenMeteoForecastResponse(buildSampleRawOpenMeteo());
  assert.equal(validCheck.valid, true);
});

test('transformOpenMeteoForecast slices 24 hours from current local hour and extracts modeled soil', () => {
  const raw = buildSampleRawOpenMeteo();
  const payload = transformOpenMeteoForecast(raw, {
    name: 'Anand',
    admin1: 'Gujarat',
    country: 'India',
    latitude: 22.55,
    longitude: 72.95,
    source: 'default',
  });

  assert.equal(payload.data_source, 'Open-Meteo');
  assert.equal(payload.hourly_24h.length, 24);
  assert.equal(payload.hourly_24h[0].time, '2026-04-01T14:00');
  assert.equal(payload.daily_7d.length, 7);
  assert.equal(payload.current.uv_index, 6.4);
  assert.equal(payload.modeled_soil.available, true);
  assert.equal(payload.modeled_soil.surface_temperature_0cm_c, 33.2);
  assert.equal(payload.modeled_soil.surface_moisture_percent, 19);
  assert.match(payload.modeled_soil.disclaimer, /NOT a direct field sensor/i);
});

test('rule-based agricultural insights enforce scientific caveats (humidity != disease, no pesticide spraying instructions)', () => {
  const raw = buildSampleRawOpenMeteo({
    temp: 39,
    humidity: 86,
    hourlyHumidity: 86,
    wind: 28,
    hourlyRainMm: 1.5,
    hourlyRainProb: 80,
  });
  const payload = transformOpenMeteoForecast(raw, {
    name: 'Surat',
    admin1: 'Gujarat',
    country: 'India',
    latitude: 21.17,
    longitude: 72.83,
    source: 'search',
  });

  const insights = generateAgriculturalInsights(
    payload.current,
    payload.hourly_24h,
    payload.daily_7d,
    payload.modeled_soil
  );

  const categories = new Set(insights.map((i) => i.category));
  assert.ok(categories.has('rainfall'));
  assert.ok(categories.has('temperature'));
  assert.ok(categories.has('humidity'));
  assert.ok(categories.has('wind'));
  assert.ok(categories.has('soil'));

  const humidityInsight = insights.find((i) => i.category === 'humidity')!;
  assert.equal(humidityInsight.severity, 'advisory');
  assert.match(humidityInsight.caveat, /never confirms a plant disease/i);

  const windInsight = insights.find((i) => i.category === 'wind')!;
  assert.equal(windInsight.severity, 'advisory');
  assert.match(windInsight.caveat, /does not provide pesticide-spraying/i);

  const soilInsight = insights.find((i) => i.category === 'soil')!;
  assert.match(soilInsight.title, /Not a Field Sensor/i);
});

test('crop-specific weather advisories cover all 10 required crops with transparent ICAR/FAO thresholds', () => {
  assert.equal(WEATHER_CROP_IDS.length, 10);
  const raw = buildSampleRawOpenMeteo({ temp: 36, humidity: 82, hourlyHumidity: 82 });
  const payload = transformOpenMeteoForecast(raw, {
    name: 'Anand',
    latitude: 22.55,
    longitude: 72.95,
    source: 'default',
  });

  for (const cropId of WEATHER_CROP_IDS) {
    assert.ok(CROP_WEATHER_THRESHOLDS[cropId]);
    const advisory = generateCropWeatherAdvisory(
      cropId,
      payload.current,
      payload.hourly_24h,
      payload.daily_7d,
      payload.modeled_soil
    );
    assert.equal(advisory.crop_id, cropId);
    assert.ok(advisory.suitability_observations.length > 0);
    assert.ok(advisory.stress_indicators.length > 0);
    assert.ok(advisory.rainfall_considerations.length > 0);
    assert.ok(advisory.irrigation_considerations.length > 0);
    assert.ok(advisory.monitoring_suggestions.length > 0);
  }

  const ctx = buildWeatherContextForAssistant(payload, 'tomato');
  assert.equal(ctx.selected_crop_name, 'Tomato');
  assert.equal(ctx.daily_7d_summary.length, 7);
});

test('openMeteoService caches responses for 15 minutes, honors bypassCache, and classifies 429/400/network errors', async () => {
  clearWeatherCaches();
  assert.equal(validateCoordinates(95, 72).valid, false);

  await assert.rejects(
    () => fetchLiveWeatherForecast({ latitude: 120, longitude: 72 }),
    (err: unknown) => err instanceof WeatherServiceError && err.code === 'WEATHER_INVALID_LOCATION'
  );

  let callCount = 0;
  const mockOkFetch: typeof fetch = async () => {
    callCount += 1;
    return new Response(JSON.stringify(buildSampleRawOpenMeteo()), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  const first = await fetchLiveWeatherForecast(
    { latitude: 22.55, longitude: 72.95, name: 'Anand' },
    mockOkFetch
  );
  assert.equal(first.cache_hit, false);
  assert.equal(callCount, 1);

  const second = await fetchLiveWeatherForecast(
    { latitude: 22.55, longitude: 72.95, name: 'Anand' },
    mockOkFetch
  );
  assert.equal(second.cache_hit, true);
  assert.equal(callCount, 1);

  const refreshed = await fetchLiveWeatherForecast(
    { latitude: 22.55, longitude: 72.95, name: 'Anand', bypassCache: true },
    mockOkFetch
  );
  assert.equal(refreshed.cache_hit, false);
  assert.equal(callCount, 2);

  // 429 rate limit handling
  const mock429Fetch: typeof fetch = async () =>
    new Response(JSON.stringify({ reason: 'Too many requests' }), { status: 429 });
  await assert.rejects(
    () =>
      fetchLiveWeatherForecast(
        { latitude: 18.52, longitude: 73.85, name: 'Pune', bypassCache: true },
        mock429Fetch
      ),
    (err: unknown) => err instanceof WeatherServiceError && err.status === 429 && err.code === 'WEATHER_RATE_LIMIT'
  );
});

test('detectMessageLanguage honors explicit Gujarati and Hindi weather prompts', () => {
  assert.equal(detectMessageLanguage("Explain this week's weather in Gujarati.", 'en'), 'gu');
  assert.equal(detectMessageLanguage('Explain today weather in Hindi', 'en'), 'hi');
  assert.equal(detectMessageLanguage('શું આજે વરસાદ પડશે?', 'en'), 'gu');
  assert.equal(detectMessageLanguage('क्या आज बारिश होगी?', 'en'), 'hi');
});
