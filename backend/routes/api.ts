import fs from 'node:fs';
import express from 'express';
import type {
  AppHealthResponse,
  AssistantReplyPayload,
  CropCategory,
  LanguageCode,
  ScanSupportedCropId,
  WeatherContextForAssistant,
  WeatherCropId,
} from '../../shared/types.ts';
import { WEATHER_CROP_IDS } from '../../shared/weatherIntelligence.ts';
import { dbRepository } from '../database/repository.ts';
import { isGeminiConfigured } from '../ai/geminiClient.ts';
import { analyzeCropLeafImage } from '../ai/cropScreeningService.ts';
import { generateFarmingAssistantReply } from '../ai/assistantService.ts';
import {
  DEFAULT_WEATHER_LOCATION,
  fetchLiveWeatherForecast,
  reverseGeocodeLocation,
  searchWeatherLocations,
  WeatherServiceError,
} from '../weather/openMeteoService.ts';
import {
  createRateLimiter,
  resolveConfinedUploadPath,
  sanitizeText,
  VALID_CROP_IDS,
  VALID_LANGUAGES,
  validateBase64Image,
} from '../middleware/security.ts';

const CROP_LABELS: Record<ScanSupportedCropId, string> = {
  tomato: 'Tomato',
  potato: 'Potato',
  bell_pepper: 'Bell Pepper',
};

const CROP_CATEGORIES: CropCategory[] = ['Cereals', 'Pulses', 'Vegetables', 'Fruits', 'Cash Crops'];
const VALID_WEATHER_CROPS = new Set<string>(WEATHER_CROP_IDS);

function sanitizeFiniteNumber(val: unknown): number | null {
  return typeof val === 'number' && Number.isFinite(val) ? val : null;
}

function sanitizeWeatherContext(raw: unknown): WeatherContextForAssistant | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const obj = raw as Record<string, unknown>;
  const currentRaw = obj.current as Record<string, unknown> | undefined;
  const next24Raw = obj.next_24h_summary as Record<string, unknown> | undefined;
  if (!currentRaw || typeof currentRaw !== 'object' || !next24Raw || typeof next24Raw !== 'object') {
    return undefined;
  }

  const temp = sanitizeFiniteNumber(currentRaw.temperature_c);
  const feels = sanitizeFiniteNumber(currentRaw.feels_like_c);
  const humidity = sanitizeFiniteNumber(currentRaw.humidity_percent);
  const wind = sanitizeFiniteNumber(currentRaw.wind_speed_kmh);
  const rain = sanitizeFiniteNumber(currentRaw.rainfall_mm);
  const cloud = sanitizeFiniteNumber(currentRaw.cloud_cover_percent);
  const min24 = sanitizeFiniteNumber(next24Raw.min_temp_c);
  const max24 = sanitizeFiniteNumber(next24Raw.max_temp_c);
  const rain24 = sanitizeFiniteNumber(next24Raw.total_expected_rainfall_mm);
  const humidHours = sanitizeFiniteNumber(next24Raw.hours_above_80_humidity);

  if (
    temp === null ||
    feels === null ||
    humidity === null ||
    wind === null ||
    rain === null ||
    cloud === null ||
    min24 === null ||
    max24 === null ||
    rain24 === null ||
    humidHours === null
  ) {
    return undefined;
  }

  const selectedCropRaw = sanitizeText(obj.selected_crop_id, 30);
  const selectedCropId = VALID_WEATHER_CROPS.has(selectedCropRaw)
    ? (selectedCropRaw as WeatherCropId)
    : undefined;

  const dailySummary = Array.isArray(obj.daily_7d_summary)
    ? obj.daily_7d_summary
        .slice(0, 7)
        .map((item) => {
          if (!item || typeof item !== 'object') return null;
          const d = item as Record<string, unknown>;
          const dMin = sanitizeFiniteNumber(d.temp_min_c);
          const dMax = sanitizeFiniteNumber(d.temp_max_c);
          const dRain = sanitizeFiniteNumber(d.rainfall_sum_mm);
          const dWind = sanitizeFiniteNumber(d.wind_speed_max_kmh);
          if (dMin === null || dMax === null || dRain === null || dWind === null) return null;
          return {
            date: sanitizeText(d.date, 20),
            condition: sanitizeText(d.condition, 60),
            temp_min_c: dMin,
            temp_max_c: dMax,
            rain_probability_max_percent: sanitizeFiniteNumber(d.rain_probability_max_percent),
            rainfall_sum_mm: dRain,
            wind_speed_max_kmh: dWind,
          };
        })
        .filter((d): d is NonNullable<typeof d> => d !== null)
    : [];

  const soilRaw = obj.modeled_soil as Record<string, unknown> | undefined;
  const modeledSoil =
    soilRaw && typeof soilRaw === 'object'
      ? {
          surface_temperature_0cm_c: sanitizeFiniteNumber(soilRaw.surface_temperature_0cm_c),
          surface_moisture_percent: sanitizeFiniteNumber(soilRaw.surface_moisture_percent),
        }
      : undefined;

  return {
    location_name: sanitizeText(obj.location_name, 120) || 'Selected Location',
    observed_time: sanitizeText(obj.observed_time, 40),
    timezone: sanitizeText(obj.timezone, 50) || 'auto',
    selected_crop_id: selectedCropId,
    selected_crop_name: sanitizeText(obj.selected_crop_name, 40) || undefined,
    current: {
      temperature_c: temp,
      feels_like_c: feels,
      condition: sanitizeText(currentRaw.condition, 60) || 'Unknown',
      humidity_percent: humidity,
      wind_speed_kmh: wind,
      wind_direction: sanitizeText(currentRaw.wind_direction, 30) || 'N/A',
      rainfall_mm: rain,
      cloud_cover_percent: cloud,
      uv_index: sanitizeFiniteNumber(currentRaw.uv_index),
      sunrise: sanitizeText(currentRaw.sunrise, 30) || null,
      sunset: sanitizeText(currentRaw.sunset, 30) || null,
    },
    next_24h_summary: {
      min_temp_c: min24,
      max_temp_c: max24,
      max_rain_probability_percent: sanitizeFiniteNumber(next24Raw.max_rain_probability_percent),
      total_expected_rainfall_mm: rain24,
      hours_above_80_humidity: humidHours,
    },
    daily_7d_summary: dailySummary,
    modeled_soil: modeledSoil,
  };
}

export function classifyGeminiError(err: unknown): { status: number; message: string; code: string } {
  const rawMessage = err instanceof Error ? err.message : String(err);
  const lower = rawMessage.toLowerCase();

  if (rawMessage.includes('GEMINI_NOT_CONFIGURED')) {
    return {
      status: 503,
      code: 'GEMINI_NOT_CONFIGURED',
      message:
        'Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets (or your server .env file) to run live AI screening and assistant queries.',
    };
  }
  if (rawMessage.includes('GEMINI_INVALID_RESPONSE')) {
    return {
      status: 502,
      code: 'GEMINI_INVALID_RESPONSE',
      message:
        'The AI service returned an incomplete or unreadable response. Please retry your question.',
    };
  }
  if (
    rawMessage.includes('API_KEY_INVALID') ||
    rawMessage.includes('PERMISSION_DENIED') ||
    rawMessage.includes('403') ||
    lower.includes('api key not valid') ||
    lower.includes('invalid api key')
  ) {
    return {
      status: 403,
      code: 'GEMINI_AUTH_ERROR',
      message:
        'The configured Gemini API key was rejected. Please verify GEMINI_API_KEY in the Settings > Secrets panel.',
    };
  }
  if (rawMessage.includes('RESOURCE_EXHAUSTED') || rawMessage.includes('429')) {
    return {
      status: 429,
      code: 'GEMINI_RATE_LIMIT',
      message:
        'The Gemini API quota or rate limit was reached. Please wait briefly and try again.',
    };
  }
  if (rawMessage.includes('UNAVAILABLE') || rawMessage.includes('503')) {
    return {
      status: 503,
      code: 'GEMINI_HIGH_DEMAND',
      message:
        'The Gemini AI service is temporarily experiencing high demand. Please wait a few seconds and click Retry.',
    };
  }
  if (
    lower.includes('fetch failed') ||
    lower.includes('econnreset') ||
    lower.includes('etimedout') ||
    lower.includes('enotfound') ||
    lower.includes('network')
  ) {
    return {
      status: 503,
      code: 'GEMINI_NETWORK_ERROR',
      message:
        'A network error interrupted the connection to Gemini AI. Check connectivity and click Retry.',
    };
  }
  return {
    status: 502,
    code: 'GEMINI_UPSTREAM_ERROR',
    message: 'Unable to complete the AI request right now. Please click Retry in a moment.',
  };
}

export function createApiRouter(): express.Router {
  const router = express.Router();

  const aiRateLimiter = createRateLimiter({
    windowMs: 60 * 1000,
    maxRequests: 25,
  });

  // 1. Health check
  router.get('/health', (_req, res) => {
    const payload: AppHealthResponse = {
      status: 'ok',
      service: 'Krishit AI Backend API',
      gemini_configured: isGeminiConfigured(),
      weather_configured: true,
      storage_mode: dbRepository.storageMode,
      timestamp: new Date().toISOString(),
    };
    res.json(payload);
  });

  // 2. Crops library (searchable + category filterable)
  router.get('/crops', (req, res) => {
    const category = sanitizeText(req.query.category, 40);
    const search = sanitizeText(req.query.search, 120);
    const crops = dbRepository.getCrops({ category, search });
    res.json({
      crops,
      categories: CROP_CATEGORIES,
      total: crops.length,
    });
  });

  // 2b. Single crop detail with related diseases and related crops
  router.get('/crops/:id', (req, res) => {
    const id = sanitizeText(req.params.id, 60);
    const crop = dbRepository.getCropById(id);
    if (!crop) {
      res.status(404).json({ error: 'Crop not found in library.' });
      return;
    }

    const relatedDiseases = dbRepository.getDiseases({ crop: crop.id });
    const relatedCrops = dbRepository
      .getCrops({ category: crop.category })
      .filter((c) => c.id !== crop.id)
      .slice(0, 4);

    res.json({
      crop,
      related_diseases: relatedDiseases,
      related_crops: relatedCrops,
    });
  });

  // 3. Diseases library (searchable + crop & category filterable)
  router.get('/diseases', (req, res) => {
    const crop = sanitizeText(req.query.crop, 40);
    const category = sanitizeText(req.query.category, 40);
    const search = sanitizeText(req.query.search, 120);
    const diseases = dbRepository.getDiseases({ crop, category, search });
    res.json({
      diseases,
      total: diseases.length,
    });
  });

  // 3b. Single disease detail with linked crop, related diseases, and advisories
  router.get('/diseases/:id', (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const disease = dbRepository.getDiseaseById(id);
    if (!disease) {
      res.status(404).json({ error: 'Disease entry not found in library.' });
      return;
    }

    const langRaw = sanitizeText(req.query.language, 10) as LanguageCode;
    const language = VALID_LANGUAGES.has(langRaw) ? langRaw : undefined;

    const crop = dbRepository.getCropById(disease.crop_id) ?? null;
    const sameCropDiseases = dbRepository
      .getDiseases({ crop: disease.crop_id })
      .filter((d) => d.id !== disease.id);
    const sameCategoryDiseases = dbRepository
      .getDiseases({ category: disease.crop_category })
      .filter((d) => d.id !== disease.id && d.crop_id !== disease.crop_id && d.pathogen_type !== 'Healthy Baseline');

    const relatedDiseases = [...sameCropDiseases, ...sameCategoryDiseases].slice(0, 4);
    const advisories = dbRepository.getAdvisoriesByDisease(disease.id, language);

    res.json({
      disease,
      crop,
      related_diseases: relatedDiseases,
      advisories,
    });
  });

  // 4. Advisories by disease
  router.get('/advisories/:diseaseId', (req, res) => {
    const diseaseId = sanitizeText(req.params.diseaseId, 80);
    const langRaw = sanitizeText(req.query.language, 10) as LanguageCode;
    const language = VALID_LANGUAGES.has(langRaw) ? langRaw : undefined;

    const advisories = dbRepository.getAdvisoriesByDisease(diseaseId, language);
    if (advisories.length === 0) {
      res.status(404).json({ error: 'No advisories found for the specified disease ID.' });
      return;
    }
    res.json({ advisories });
  });

  // 5. Submit crop leaf image scan
  router.post('/scan', aiRateLimiter, async (req, res) => {
    const body = req.body as {
      imageBase64?: unknown;
      mimeType?: unknown;
      cropId?: unknown;
      language?: unknown;
    };

    const cropId = sanitizeText(body?.cropId, 40) as ScanSupportedCropId;
    if (!VALID_CROP_IDS.has(cropId)) {
      res.status(400).json({ error: 'Invalid crop selection. Supported crops for preliminary leaf screening: tomato, potato, bell_pepper.' });
      return;
    }

    const langRaw = sanitizeText(body?.language, 10) as LanguageCode;
    const language: LanguageCode = VALID_LANGUAGES.has(langRaw) ? langRaw : 'en';

    if (typeof body?.imageBase64 !== 'string') {
      res.status(400).json({ error: 'A valid base64 image payload is required.' });
      return;
    }

    const validation = validateBase64Image(
      body.imageBase64,
      typeof body.mimeType === 'string' ? body.mimeType : undefined
    );
    if (!validation.valid) {
      res.status(400).json({ error: validation.error });
      return;
    }

    try {
      const cropName = CROP_LABELS[cropId];
      const screeningResult = await analyzeCropLeafImage({
        imageBuffer: validation.buffer,
        mimeType: validation.mimeType,
        cropName,
        language,
      });

      const savedImage = dbRepository.saveUploadedImage(validation.buffer, validation.extension);
      const user = dbRepository.getUsers()[0];

      const createdScan = dbRepository.createScan({
        user_id: user.id,
        crop_id: cropId,
        crop_type: cropName,
        image_url: savedImage.imageUrl,
        storage_reference: savedImage.storageReference,
        visual_observations: screeningResult.visual_observations,
        possible_condition: screeningResult.possible_condition,
        confidence_level: screeningResult.confidence_level,
        screening_status: screeningResult.screening_status,
        possible_symptoms: screeningResult.possible_symptoms,
        recommended_next_steps: screeningResult.recommended_next_steps,
        image_quality: screeningResult.image_quality,
        limitations: screeningResult.limitations,
        is_valid_plant_leaf: screeningResult.is_valid_plant_leaf,
        differential_notes: screeningResult.differential_notes,
        screening_engine: 'gemini-vision-preliminary',
        is_demo: false,
      });

      res.status(201).json({
        scan: createdScan,
        result: screeningResult,
      });
    } catch (err) {
      const classified = classifyGeminiError(err);
      res.status(classified.status).json({
        error: classified.message,
        code: classified.code,
      });
    }
  });

  // 6. List scans
  router.get('/scans', (req, res) => {
    const crop = sanitizeText(req.query.crop, 40);
    const status = sanitizeText(req.query.status, 60);
    const search = sanitizeText(req.query.search, 120);
    const scans = dbRepository.getScans({ crop, status, search });
    res.json({
      scans,
      storage_mode: dbRepository.storageMode,
    });
  });

  // 7. Single scan details
  router.get('/scans/:id', (req, res) => {
    const id = sanitizeText(req.params.id, 60);
    const scan = dbRepository.getScanById(id);
    if (!scan) {
      res.status(404).json({ error: 'Scan record not found.' });
      return;
    }
    const feedback = dbRepository.getFeedbackByScan(id);
    res.json({ scan, feedback });
  });

  // 8. Delete scan
  router.delete('/scans/:id', (req, res) => {
    const id = sanitizeText(req.params.id, 60);
    const deleted = dbRepository.deleteScan(id);
    if (!deleted) {
      res.status(404).json({ error: 'Scan record not found.' });
      return;
    }
    res.json({ deleted: true, id });
  });

  // Reset demo records endpoint (used in Settings)
  router.post('/scans/reset-demo', (_req, res) => {
    const scans = dbRepository.resetDemoData();
    res.json({ scans, message: 'Sample demonstration scans restored.' });
  });

  // 9. AI Farming Assistant
  router.post('/assistant', aiRateLimiter, async (req, res) => {
    const body = req.body as {
      message?: unknown;
      language?: unknown;
      history?: unknown;
      scanId?: unknown;
      weatherContext?: unknown;
    };

    const message = sanitizeText(body?.message, 1500);
    if (!message) {
      res.status(400).json({ error: 'Please enter a question for Krishit AI Assistant.' });
      return;
    }

    const langRaw = sanitizeText(body?.language, 10) as LanguageCode;
    const language: LanguageCode = VALID_LANGUAGES.has(langRaw) ? langRaw : 'en';

    const history = Array.isArray(body?.history)
      ? body.history
          .filter(
            (item): item is { role: 'user' | 'assistant'; content: string } =>
              typeof item === 'object' &&
              item !== null &&
              'role' in item &&
              (item.role === 'user' || item.role === 'assistant') &&
              'content' in item &&
              typeof item.content === 'string'
          )
          .map((item) => ({
            role: item.role,
            content: sanitizeText(item.content, 1500),
          }))
          .filter((item) => item.content.length > 0)
      : [];

    const scanId = sanitizeText(body?.scanId, 60);
    const scanContext = scanId ? dbRepository.getScanById(scanId) : undefined;
    const weatherContext = sanitizeWeatherContext(body?.weatherContext);

    try {
      const structured = await generateFarmingAssistantReply({
        message,
        language,
        history,
        scanContext,
        weatherContext,
      });

      const payload: AssistantReplyPayload = {
        reply: structured.answer,
        follow_up_questions: structured.follow_up_questions,
        uncertainty_note: structured.uncertainty_note,
        expert_referral_needed: structured.expert_referral_needed,
        language: structured.detected_language,
        scan_context_id: scanContext?.id ?? null,
        timestamp: new Date().toISOString(),
      };

      res.json(payload);
    } catch (err) {
      const classified = classifyGeminiError(err);
      res.status(classified.status).json({
        error: classified.message,
        code: classified.code,
      });
    }
  });

  // 10. Scan Feedback
  router.post('/feedback', (req, res) => {
    const body = req.body as {
      scan_id?: unknown;
      helpful?: unknown;
      user_feedback?: unknown;
    };

    const scanId = sanitizeText(body?.scan_id, 60);
    if (!scanId || !dbRepository.getScanById(scanId)) {
      res.status(404).json({ error: 'Valid scan_id is required to submit feedback.' });
      return;
    }

    const helpful = Boolean(body?.helpful);
    const userFeedback = sanitizeText(body?.user_feedback, 800);
    if (!userFeedback) {
      res.status(400).json({ error: 'Please include brief feedback notes before submitting.' });
      return;
    }

    const created = dbRepository.addFeedback({
      scan_id: scanId,
      helpful,
      user_feedback: userFeedback,
    });
    res.status(201).json({ feedback: created });
  });

  // 11. Reports summary
  router.get('/reports/summary', (_req, res) => {
    res.json(dbRepository.getReportSummary());
  });

  // 12. Model versions & future ML architecture info
  router.get('/model/info', (_req, res) => {
    res.json({
      models: dbRepository.getModelVersions(),
      separation_notice:
        'Gemini multimodal visual screening and future trained classification models (MobileNetV2 / EfficientNetB0) are architected as two independent modules.',
    });
  });

  // 13. Live Weather Forecast via Open-Meteo (with 15-minute cache; never returns fake fallback data)
  router.get('/weather', async (req, res) => {
    const hasLat = typeof req.query.lat === 'string' && req.query.lat.trim().length > 0;
    const hasLon = typeof req.query.lon === 'string' && req.query.lon.trim().length > 0;

    let latitude = DEFAULT_WEATHER_LOCATION.latitude;
    let longitude = DEFAULT_WEATHER_LOCATION.longitude;
    let name = sanitizeText(req.query.name, 100) || DEFAULT_WEATHER_LOCATION.name;
    let admin1 = sanitizeText(req.query.admin1, 100) || (hasLat ? undefined : DEFAULT_WEATHER_LOCATION.admin1);
    let country = sanitizeText(req.query.country, 80) || (hasLat ? undefined : DEFAULT_WEATHER_LOCATION.country);
    const sourceRaw = sanitizeText(req.query.source, 20);
    const source: 'geolocation' | 'search' | 'default' =
      sourceRaw === 'geolocation' || sourceRaw === 'search' || sourceRaw === 'default'
        ? sourceRaw
        : hasLat
          ? 'search'
          : 'default';

    if (hasLat || hasLon) {
      if (!hasLat || !hasLon) {
        res.status(400).json({
          error: 'Both lat and lon query parameters are required when specifying coordinates.',
          code: 'WEATHER_INVALID_LOCATION',
        });
        return;
      }
      latitude = Number(req.query.lat);
      longitude = Number(req.query.lon);
      if (!sanitizeText(req.query.name, 100)) {
        name = '';
      }
    }

    const bypassCache = req.query.refresh === 'true' || req.query.refresh === '1';

    try {
      const forecast = await fetchLiveWeatherForecast({
        latitude,
        longitude,
        name: name || undefined,
        admin1: admin1 || undefined,
        country: country || undefined,
        source,
        bypassCache,
      });
      res.json(forecast);
    } catch (err) {
      if (err instanceof WeatherServiceError) {
        res.status(err.status).json({ error: err.message, code: err.code });
        return;
      }
      res.status(503).json({
        error: 'Unable to retrieve live weather data from Open-Meteo. Please try again.',
        code: 'WEATHER_API_UNAVAILABLE',
      });
    }
  });

  // 13b. Live City Search via Open-Meteo Geocoding API
  router.get('/weather/search', async (req, res) => {
    const q = sanitizeText(req.query.q, 100);
    if (q.length < 2) {
      res.status(400).json({
        error: 'Enter at least 2 characters to search for a city or region.',
        code: 'WEATHER_INVALID_LOCATION',
      });
      return;
    }

    try {
      const results = await searchWeatherLocations(q);
      res.json({
        query: q,
        results,
        data_source: 'Open-Meteo',
      });
    } catch (err) {
      if (err instanceof WeatherServiceError) {
        res.status(err.status).json({ error: err.message, code: err.code });
        return;
      }
      res.status(503).json({
        error: 'Unable to reach Open-Meteo geocoding search right now. Please try again.',
        code: 'WEATHER_API_UNAVAILABLE',
      });
    }
  });

  // 13c. Reverse Geocode Coordinates for Browser Geolocation
  router.get('/weather/reverse', async (req, res) => {
    const lat = Number(req.query.lat);
    const lon = Number(req.query.lon);

    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      res.status(400).json({
        error: 'Valid numeric lat and lon parameters are required.',
        code: 'WEATHER_INVALID_LOCATION',
      });
      return;
    }

    try {
      const location = await reverseGeocodeLocation(lat, lon);
      res.json({ location });
    } catch (err) {
      if (err instanceof WeatherServiceError) {
        res.status(err.status).json({ error: err.message, code: err.code });
        return;
      }
      res.status(503).json({
        error: 'Unable to resolve city name for detected coordinates.',
        code: 'WEATHER_API_UNAVAILABLE',
      });
    }
  });

  // 14. Safely serve persisted local upload images with strict path confinement
  router.get('/uploads/:filename', (req, res) => {
    const filename = sanitizeText(req.params.filename, 120);
    const resolved = resolveConfinedUploadPath(dbRepository.uploadsDir, filename);
    if (!resolved || !fs.existsSync(resolved)) {
      res.status(404).json({ error: 'Uploaded image not found.' });
      return;
    }
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.sendFile(resolved);
  });

  return router;
}
