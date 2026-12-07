import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  detectMessageLanguage,
  normalizeConversationHistory,
  parseStructuredAssistantResponse,
} from '../backend/ai/assistantService.ts';
import {
  getGeminiClient,
  resetModelCooldowns,
  runWithModelFallback,
} from '../backend/ai/geminiClient.ts';
import { classifyGeminiError } from '../backend/routes/api.ts';
import { LocalJsonRepository } from '../backend/database/repository.ts';
import { TRANSLATIONS } from '../src/translations/index.ts';

describe('AI Farming Chatbot Logic & Error Handling', () => {
  it('automatically detects English, Gujarati, and Hindi message scripts', () => {
    assert.equal(detectMessageLanguage('How can I improve tomato plant health?', 'gu'), 'en');
    assert.equal(detectMessageLanguage('પાંદડા પીળા કેમ પડે છે?', 'en'), 'gu');
    assert.equal(detectMessageLanguage('धान की सामान्य बीमारियाँ क्या हैं?', 'en'), 'hi');
    assert.equal(detectMessageLanguage('12345', 'gu'), 'gu');
  });

  it('fails over across Gemini models on 429/503 and cools down failing models', async () => {
    resetModelCooldowns();
    const attemptedFirst: string[] = [];
    const res1 = await runWithModelFallback(
      async (model) => {
        attemptedFirst.push(model);
        if (model === 'm-quota') {
          const e = new Error('429 RESOURCE_EXHAUSTED') as Error & { status?: number };
          e.status = 429;
          throw e;
        }
        if (model === 'm-busy') {
          const e = new Error('503 UNAVAILABLE') as Error & { status?: number };
          e.status = 503;
          throw e;
        }
        return `ok:${model}`;
      },
      ['m-quota', 'm-busy', 'm-healthy']
    );
    assert.equal(res1, 'ok:m-healthy');
    assert.deepEqual(attemptedFirst, ['m-quota', 'm-busy', 'm-healthy']);

    // Second call skips cooled-down models immediately
    const attemptedSecond: string[] = [];
    const res2 = await runWithModelFallback(
      async (model) => {
        attemptedSecond.push(model);
        return `ok:${model}`;
      },
      ['m-quota', 'm-busy', 'm-healthy']
    );
    assert.equal(res2, 'ok:m-healthy');
    assert.deepEqual(attemptedSecond, ['m-healthy']);
    resetModelCooldowns();
  });

  it('fails fast on invalid API key errors without cycling through fallback models', async () => {
    resetModelCooldowns();
    const attempted: string[] = [];
    await assert.rejects(
      () =>
        runWithModelFallback(
          async (model) => {
            attempted.push(model);
            throw new Error('API key not valid. Please pass a valid API key. (API_KEY_INVALID)');
          },
          ['m-1', 'm-2', 'm-3']
        ),
      /API_KEY_INVALID/
    );
    assert.deepEqual(attempted, ['m-1']);
  });

  it('normalizes multi-turn conversation history and merges consecutive same-role messages', () => {
    const normalized = normalizeConversationHistory([
      { role: 'assistant', content: 'Leading welcome message should be stripped' },
      { role: 'user', content: 'What causes yellow leaves?' },
      { role: 'user', content: 'Especially on lower tomato leaves' },
      { role: 'assistant', content: 'Yellowing can stem from nitrogen deficiency or fungal spots.' },
      { role: 'user', content: 'How can I check soil drainage?' },
    ]);

    assert.equal(normalized.length, 3);
    assert.equal(normalized[0].role, 'user');
    assert.ok(normalized[0].parts[0].text.includes('What causes yellow leaves?'));
    assert.ok(normalized[0].parts[0].text.includes('Especially on lower tomato leaves'));
    assert.equal(normalized[1].role, 'model');
    assert.equal(normalized[2].role, 'user');
  });

  it('parses structured Gemini JSON response with follow-up questions and uncertainty note', () => {
    const parsed = parseStructuredAssistantResponse(
      JSON.stringify({
        answer: 'Early blight starts on older lower tomato leaves with dark concentric rings.',
        follow_up_questions: [
          'How do I prevent soil splash onto lower leaves?',
          'How is early blight different from late blight?',
        ],
        uncertainty_note: 'Septoria leaf spot can look similar in early stages; confirm with KVK.',
        expert_referral_needed: true,
      })
    );

    assert.ok(parsed.answer.includes('concentric rings'));
    assert.equal(parsed.follow_up_questions.length, 2);
    assert.equal(parsed.expert_referral_needed, true);
    assert.ok(parsed.uncertainty_note?.includes('KVK'));
  });

  it('falls back cleanly on plain-text model output and throws GEMINI_INVALID_RESPONSE on empty output', () => {
    const plain = parseStructuredAssistantResponse('Water tomato roots early in the morning.');
    assert.equal(plain.answer, 'Water tomato roots early in the morning.');
    assert.deepEqual(plain.follow_up_questions, []);

    assert.throws(() => parseStructuredAssistantResponse('   '), /GEMINI_INVALID_RESPONSE/);
    assert.throws(
      () => parseStructuredAssistantResponse(JSON.stringify({ answer: '' })),
      /GEMINI_INVALID_RESPONSE/
    );
  });

  it('handles missing GEMINI_API_KEY honestly without fabricating responses', () => {
    const prevKey = process.env.GEMINI_API_KEY;
    try {
      delete process.env.GEMINI_API_KEY;
      assert.throws(() => getGeminiClient(), /GEMINI_NOT_CONFIGURED/);
    } finally {
      if (prevKey !== undefined) {
        process.env.GEMINI_API_KEY = prevKey;
      }
    }
  });

  it('classifies missing key, invalid key, rate limits, high demand, invalid responses, and network errors accurately', () => {
    assert.equal(classifyGeminiError(new Error('GEMINI_NOT_CONFIGURED')).status, 503);
    assert.equal(classifyGeminiError(new Error('GEMINI_NOT_CONFIGURED')).code, 'GEMINI_NOT_CONFIGURED');

    assert.equal(classifyGeminiError(new Error('API key not valid')).status, 403);
    assert.equal(classifyGeminiError(new Error('API key not valid')).code, 'GEMINI_AUTH_ERROR');

    assert.equal(classifyGeminiError(new Error('429 RESOURCE_EXHAUSTED')).status, 429);
    assert.equal(classifyGeminiError(new Error('429 RESOURCE_EXHAUSTED')).code, 'GEMINI_RATE_LIMIT');

    assert.equal(classifyGeminiError(new Error('503 UNAVAILABLE')).status, 503);
    assert.equal(classifyGeminiError(new Error('503 UNAVAILABLE')).code, 'GEMINI_HIGH_DEMAND');

    assert.equal(classifyGeminiError(new Error('GEMINI_INVALID_RESPONSE')).status, 502);
    assert.equal(classifyGeminiError(new Error('GEMINI_INVALID_RESPONSE')).code, 'GEMINI_INVALID_RESPONSE');

    assert.equal(classifyGeminiError(new Error('TypeError: fetch failed')).status, 503);
    assert.equal(classifyGeminiError(new Error('TypeError: fetch failed')).code, 'GEMINI_NETWORK_ERROR');
  });

  it('includes all 5 required starter questions in English, Gujarati, and Hindi', () => {
    assert.deepEqual(TRANSLATIONS.en.assistant.exampleQuestions, [
      'How can I improve tomato plant health?',
      'What causes yellow leaves?',
      'How do I identify early blight?',
      'What are common rice diseases?',
      'How can I improve soil health?',
    ]);
    assert.equal(TRANSLATIONS.gu.assistant.exampleQuestions.length, 5);
    assert.equal(TRANSLATIONS.hi.assistant.exampleQuestions.length, 5);
  });
});

describe('Expanded 24-Crop & 52-Disease Agricultural Library', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'krishit-lib-test-'));
  const repo = new LocalJsonRepository(tmpDir);

  const REQUIRED_CROP_IDS = [
    'rice',
    'wheat',
    'maize',
    'chickpea',
    'pigeon_pea',
    'green_gram',
    'tomato',
    'potato',
    'bell_pepper',
    'brinjal',
    'chilli',
    'okra',
    'onion',
    'cabbage',
    'cauliflower',
    'mango',
    'banana',
    'grapes',
    'citrus',
    'pomegranate',
    'cotton',
    'sugarcane',
    'groundnut',
    'soybean',
  ];

  it('contains all 23 requested crops plus preserved Bell Pepper (24 total) with all 15 agronomic fields', () => {
    const allCrops = repo.getCrops();
    assert.equal(allCrops.length, 24);

    for (const cropId of REQUIRED_CROP_IDS) {
      const crop = repo.getCropById(cropId);
      assert.ok(crop, `Missing required crop: ${cropId}`);
      assert.ok(crop.crop_name.length > 0);
      assert.ok(crop.scientific_name.length > 0);
      assert.ok(crop.category.length > 0);
      assert.ok(crop.description.length > 20);
      assert.ok(crop.growing_season.length > 0);
      assert.ok(crop.soil_information.type.length > 0);
      assert.ok(crop.climate_requirements.length > 0);
      assert.ok(crop.watering_considerations.length >= 2);
      assert.ok(crop.common_pests.length >= 2);
      assert.ok(crop.visible_symptoms.length >= 2);
      assert.ok(crop.preventive_care.length >= 3);
      assert.ok(crop.harvesting_information.length > 10);
      assert.ok(crop.suitable_farming_conditions.length > 10);
      assert.ok(crop.reference_sources.length >= 1);
      assert.ok(crop.related_disease_ids.length >= 1);
      assert.equal(crop.has_validated_disease_model, false);
    }
  });

  it('filters crops accurately by category and search term (including localized Gujarati/Hindi)', () => {
    assert.equal(repo.getCrops({ category: 'Cereals' }).length, 3);
    assert.equal(repo.getCrops({ category: 'Pulses' }).length, 3);
    assert.equal(repo.getCrops({ category: 'Vegetables' }).length, 9);
    assert.equal(repo.getCrops({ category: 'Fruits' }).length, 5);
    assert.equal(repo.getCrops({ category: 'Cash Crops' }).length, 4);

    const riceMatches = repo.getCrops({ search: 'Oryza' });
    assert.equal(riceMatches.length, 1);
    assert.equal(riceMatches[0].id, 'rice');

    const guMatches = repo.getCrops({ search: 'ડાંગર' });
    assert.equal(guMatches.length, 1);
    assert.equal(guMatches[0].id, 'rice');

    const hiMatches = repo.getCrops({ search: 'कपास' });
    assert.equal(hiMatches.length, 1);
    assert.equal(hiMatches[0].id, 'cotton');
  });

  it('provides verified diseases for every single one of the 24 crops with all required fields', () => {
    const allDiseases = repo.getDiseases();
    assert.ok(allDiseases.length >= 50, `Expected >= 50 disease entries, got ${allDiseases.length}`);

    for (const cropId of REQUIRED_CROP_IDS) {
      const cropDiseases = repo.getDiseases({ crop: cropId });
      assert.ok(
        cropDiseases.length >= 1,
        `Crop ${cropId} must have at least one verified disease entry`
      );
      for (const disease of cropDiseases) {
        assert.ok(disease.disease_name.length > 0);
        assert.ok(disease.pathogen_name.length > 0);
        assert.ok(disease.common_visible_symptoms.length >= 1);
        assert.ok(disease.environmental_risk_factors.length >= 1);
        assert.ok(disease.spread_conditions.length >= 1);
        assert.ok(disease.preventive_practices.length >= 2);
        assert.ok(disease.general_management_guidance.length >= 1);
        assert.ok(disease.source_reference.length > 5);
        assert.ok(repo.getDiseaseById(disease.id));
      }
    }

    const cerealDiseases = repo.getDiseases({ category: 'Cereals' });
    assert.ok(cerealDiseases.length >= 6);
    assert.ok(cerealDiseases.every((d) => d.crop_category === 'Cereals'));

    const blastMatches = repo.getDiseases({ search: 'Magnaporthe' });
    assert.equal(blastMatches.length, 1);
    assert.equal(blastMatches[0].id, 'rice_blast');
  });

  it('preserves scan persistence across repository reloads', () => {
    const created = repo.createScan({
      user_id: 'usr_demo_farmer_01',
      crop_id: 'tomato',
      crop_type: 'Tomato',
      image_url: '/api/uploads/test.jpg',
      storage_reference: 'demo-asset://test',
      visual_observations: ['Test observation'],
      possible_condition: 'Test condition',
      confidence_level: 'Low',
      screening_status: 'Needs further verification',
      possible_symptoms: [],
      recommended_next_steps: ['Verify with KVK'],
      image_quality: 'Fair',
      limitations: ['Test limitation'],
      is_valid_plant_leaf: true,
      screening_engine: 'gemini-vision-preliminary',
      is_demo: false,
    });

    const reloadedRepo = new LocalJsonRepository(tmpDir);
    const found = reloadedRepo.getScanById(created.id);
    assert.ok(found);
    assert.equal(found.possible_condition, 'Test condition');

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });
});
