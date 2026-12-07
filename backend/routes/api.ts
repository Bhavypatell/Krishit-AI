import fs from 'node:fs';
import express from 'express';
import type {
  AppHealthResponse,
  AssistantReplyPayload,
  CropCategory,
  LanguageCode,
  ScanSupportedCropId,
  WeatherInsightData,
} from '../../shared/types.ts';
import { dbRepository } from '../database/repository.ts';
import { isGeminiConfigured } from '../ai/geminiClient.ts';
import { analyzeCropLeafImage } from '../ai/cropScreeningService.ts';
import { generateFarmingAssistantReply } from '../ai/assistantService.ts';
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

function getWeatherInsight(): WeatherInsightData {
  const weatherKey = process.env.WEATHER_API_KEY?.trim();
  const hasLiveKey = Boolean(weatherKey && weatherKey.length > 0);
  const defaultLocation = process.env.WEATHER_DEFAULT_CITY?.trim() || 'Anand, Gujarat (Demo Location)';

  // Never fabricate live readings; clearly label demo snapshot when no weather provider key is configured.
  return {
    mode: 'demo',
    provider_configured: hasLiveKey,
    location: defaultLocation,
    observed_at: 'Sample Snapshot — Not Live Telemetry',
    temperature_c: 26,
    humidity_percent: 78,
    rainfall_mm: 4.2,
    wind_speed_kmh: 11,
    condition: 'Partly Cloudy & Humid (Demo Reference)',
    disclaimer: hasLiveKey
      ? 'A weather API key environment variable is detected, but no external live weather provider adapter is enabled in this build yet. Values shown are illustrative demo figures.'
      : 'Demo Mode: No live weather API key is configured. The readings displayed here are static educational sample figures to demonstrate weather-linked crop advisories, not live local weather.',
    farming_guidance: [
      {
        title: 'High Humidity & Foliar Disease Scouting',
        category: 'Disease Vigilance',
        advice:
          'When relative humidity exceeds 75% alongside mild temperatures, inspect lower Tomato and Potato leaves early in the morning for blight or leaf mold indicators.',
      },
      {
        title: 'Morning Root-Zone Irrigation',
        category: 'Irrigation Timing',
        advice:
          'Irrigate at the root zone before 9:00 AM rather than evening hours so canopies dry quickly and avoid prolonged overnight leaf wetness.',
      },
      {
        title: 'Post-Shower Field Hygiene',
        category: 'Field Operations',
        advice:
          'Wait until foliage dries completely after rain or heavy dew before pruning, staking, or harvesting Bell Pepper and Tomato rows to reduce bacterial splash transfer.',
      },
      {
        title: 'Light Wind & Canopy Ventilation',
        category: 'Protected Crops',
        advice:
          'Open side vents in polyhouses during calm, humid mornings to maintain steady air exchange and reduce condensation on leaf undersides.',
      },
    ],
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
      weather_configured: Boolean(process.env.WEATHER_API_KEY?.trim()),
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

    try {
      const structured = await generateFarmingAssistantReply({
        message,
        language,
        history,
        scanContext,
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

  // 13. Weather insights (transparent Demo Mode unless configured)
  router.get('/weather', (_req, res) => {
    res.json(getWeatherInsight());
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
